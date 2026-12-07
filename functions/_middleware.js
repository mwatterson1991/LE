/* LE's front door on Cloudflare. Runs before every file is served.
   - Nobody gets a file without signing in with a Google account on the Leland domain.
   - Every signed-in action the site reports is written down, so the Usage page can say who uses LE and how much.

   Needs two things set on the Cloudflare Pages project (Settings):
     GOOGLE_CLIENT_ID   variable   the Google sign-in client ID (public, not a secret)
     DB                 binding    a D1 database (tables are created here on first run)
   Optional:
     ADMINS             variable   comma-separated emails that can open the Usage page
     DOMAIN             variable   the Google Workspace domain allowed in (default joinleland.com)
   Until GOOGLE_CLIENT_ID and DB exist the site stays closed. */

const COOKIE = 'le_s', DAYS = 30;
let ready = false, keys = null, keysAt = 0;
const seen = new Map(); // session id -> {email,name,exp}, per running copy, saves a database read per file

const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });
const b64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));

async function init(db) {
  if (ready) return;
  await db.batch([
    db.prepare('CREATE TABLE IF NOT EXISTS sessions (id TEXT PRIMARY KEY, email TEXT, name TEXT, exp INTEGER)'),
    db.prepare('CREATE TABLE IF NOT EXISTS events (ts INTEGER, email TEXT, name TEXT, event TEXT, detail TEXT)'),
    db.prepare('CREATE INDEX IF NOT EXISTS events_email ON events (email, ts)'),
  ]);
  ready = true;
}

/* Check a Google sign-in token: signed by Google, meant for this site, not expired, verified email on the Leland domain */
async function verifyGoogle(token, clientId, domain) {
  const [h, p, s] = token.split('.');
  const head = JSON.parse(new TextDecoder().decode(b64(h))), body = JSON.parse(new TextDecoder().decode(b64(p)));
  if (!keys || Date.now() - keysAt > 3600e3) { keys = (await (await fetch('https://www.googleapis.com/oauth2/v3/certs')).json()).keys; keysAt = Date.now(); }
  const jwk = keys.find(k => k.kid === head.kid);
  if (!jwk || head.alg !== 'RS256') throw new Error('unknown signing key');
  const key = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
  if (!await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, b64(s), new TextEncoder().encode(h + '.' + p))) throw new Error('bad signature');
  if (body.aud !== clientId) throw new Error('wrong audience');
  if (!['accounts.google.com', 'https://accounts.google.com'].includes(body.iss)) throw new Error('wrong issuer');
  if (body.exp * 1000 < Date.now()) throw new Error('expired');
  if (!body.email_verified || body.hd !== domain || !String(body.email).toLowerCase().endsWith('@' + domain)) throw new Error('not a ' + domain + ' account');
  return { email: body.email.toLowerCase(), name: body.name || body.email };
}

async function session(request, db) {
  const id = ((request.headers.get('cookie') || '').match(new RegExp('(?:^|; )' + COOKIE + '=([a-f0-9]{64})')) || [])[1];
  if (!id) return null;
  let s = seen.get(id);
  if (!s) { s = await db.prepare('SELECT email, name, exp FROM sessions WHERE id = ?').bind(id).first(); if (s) seen.set(id, s); }
  if (!s || s.exp < Date.now()) { seen.delete(id); return null; }
  return { ...s, id };
}

const door = (clientId, domain) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>LE</title>
<style>html,body{height:100%;margin:0;background:#fff}body{display:grid;place-items:center;font-family:Macan,system-ui,sans-serif;color:#0f0f10}@font-face{font-family:Macan;src:url(/fonts/Macan-SemiBold-Q.woff2);font-weight:600}
main{display:grid;justify-items:center;gap:36px}h1{margin:0;font-size:34px;font-weight:600;letter-spacing:-.01em}p{margin:0;font-size:14px;color:#b3261e;min-height:18px}</style>
<script src="https://accounts.google.com/gsi/client" async defer></script></head><body><main><h1>LE</h1><div id="g"></div><p id="e"></p></main>
<script>
function done(r){fetch('/auth/google',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({credential:r.credential})}).then(function(x){return x.json()}).then(function(j){if(j.ok)location.reload();else document.getElementById('e').textContent=j.error})}
window.onload=function(){google.accounts.id.initialize({client_id:${JSON.stringify(clientId)},callback:done,hd:${JSON.stringify(domain)},auto_select:true});
google.accounts.id.renderButton(document.getElementById('g'),{theme:'outline',size:'large',shape:'rectangular',text:'signin_with',logo_alignment:'left'})}
</script></body></html>`;

export async function onRequest({ request, env, next }) {
  const url = new URL(request.url), domain = env.DOMAIN || 'joinleland.com';
  if (!env.DB || !env.GOOGLE_CLIENT_ID) return new Response('LE is closed while sign-in is being set up.', { status: 503 });
  await init(env.DB);

  if (url.pathname === '/auth/google' && request.method === 'POST') {
    try {
      const { credential } = await request.json();
      const who = await verifyGoogle(credential, env.GOOGLE_CLIENT_ID, domain);
      const id = [...crypto.getRandomValues(new Uint8Array(32))].map(b => b.toString(16).padStart(2, '0')).join('');
      const exp = Date.now() + DAYS * 864e5;
      await env.DB.batch([
        env.DB.prepare('INSERT INTO sessions (id, email, name, exp) VALUES (?, ?, ?, ?)').bind(id, who.email, who.name, exp),
        env.DB.prepare('DELETE FROM sessions WHERE exp < ?').bind(Date.now()),
        env.DB.prepare('INSERT INTO events (ts, email, name, event, detail) VALUES (?, ?, ?, ?, ?)').bind(Date.now(), who.email, who.name, 'signin', ''),
      ]);
      return new Response(JSON.stringify({ ok: true }), { headers: { 'content-type': 'application/json', 'set-cookie': `${COOKIE}=${id}; Path=/; Max-Age=${DAYS * 86400}; HttpOnly; Secure; SameSite=Lax` } });
    } catch (e) { return json({ ok: false, error: 'Sign in with your @' + domain + ' Google account.' }, 403); }
  }

  /* the one file anyone may load: the font the sign-in page is set in */
  if (url.pathname === '/fonts/Macan-SemiBold-Q.woff2') return next();
  const me = await session(request, env.DB);
  if (!me) {
    const page = request.method === 'GET' && (request.headers.get('accept') || '').includes('text/html');
    return page ? new Response(door(env.GOOGLE_CLIENT_ID, domain), { status: 401, headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } }) : new Response('Sign in first.', { status: 401 });
  }
  const admin = (env.ADMINS || '').toLowerCase().split(',').map(s => s.trim()).includes(me.email);

  if (url.pathname === '/auth/out') {
    await env.DB.prepare('DELETE FROM sessions WHERE id = ?').bind(me.id).run(); seen.delete(me.id);
    return new Response(null, { status: 302, headers: { location: '/', 'set-cookie': `${COOKIE}=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Lax` } });
  }
  if (url.pathname === '/api/me') return json({ email: me.email, name: me.name, admin });
  if (url.pathname === '/api/track' && request.method === 'POST') {
    try {
      const { event, detail } = await request.json();
      if (!/^[a-z]{2,16}$/.test(event || '')) return json({ ok: false }, 400);
      await env.DB.prepare('INSERT INTO events (ts, email, name, event, detail) VALUES (?, ?, ?, ?, ?)').bind(Date.now(), me.email, me.name, event, String(detail || '').slice(0, 200)).run();
    } catch (e) { return json({ ok: false }, 400); }
    return json({ ok: true });
  }
  if (url.pathname === '/api/usage') {
    if (!admin) return json({ error: 'Not for this account.' }, 403);
    const since = Date.now() - (Math.min(365, +url.searchParams.get('days') || 30)) * 864e5;
    const [people, top, days] = await env.DB.batch([
      env.DB.prepare(`SELECT email, MAX(name) name, MAX(ts) last, COUNT(DISTINCT CAST(ts / 86400000 AS INTEGER)) days,
        SUM(event = 'view') views, SUM(event = 'open') opens, SUM(event = 'download') downloads, SUM(event = 'copy') copies, SUM(event = 'make') makes
        FROM events WHERE ts > ? GROUP BY email ORDER BY last DESC`).bind(since),
      env.DB.prepare(`SELECT detail, COUNT(*) n, COUNT(DISTINCT email) people FROM events WHERE ts > ? AND event IN ('open', 'download', 'copy') AND detail != '' GROUP BY detail ORDER BY n DESC LIMIT 25`).bind(since),
      env.DB.prepare(`SELECT CAST(ts / 86400000 AS INTEGER) day, COUNT(DISTINCT email) people, COUNT(*) n FROM events WHERE ts > ? GROUP BY day ORDER BY day`).bind(since),
    ]);
    return json({ people: people.results, top: top.results, days: days.results });
  }
  return next();
}
