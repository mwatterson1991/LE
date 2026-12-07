// Run in the person's browser while they are signed in to the product.
// Copies the real page code and styles of each screen. No screenshots.
//
// Rules this follows:
// - 1280 wide: the width that fills a 1920 frame at one fixed size, so the camera never moves sideways.
// - Styles are copied whole, per screen. Never merge or trim them: that breaks fonts and layout.
// - A menu or list that the tour opens is captured open, on the screen where it is opened.
//
// Usage:
//   await leCapture([['/expert/dashboard'], ['/home','browse-open','top','Browse'], ['/expert/profile/background','offerings-open','left','Offerings']])
// Each job is [path, name?, where?, label?]. With where+label the button with that label is clicked before copying.
// Result: window.__out holds every screen and style file (gzip + base64) and a map of screen -> style file.
window.leCapture = async (jobs, W = 1280, H = 900) => {
  const vis = (d, e) => { const r = e.getBoundingClientRect(); if (!r.width || !r.height) return false; const h = d.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return h && (e === h || e.contains(h)); };
  const snap = async (doc, win) => {
    const abs = u => { try { return new URL(u, win.location.href).href } catch { return u } };
    let css = '';
    for (const s of doc.styleSheets) {
      try { css += [...s.cssRules].map(r => r.cssText).join('\n') + '\n'; }
      catch (e) { if (s.href) { try { css += await (await fetch(s.href)).text() + '\n'; } catch (e2) {} } }
    }
    css = css.replace(/url\((['"]?)(?!data:|https?:|#)([^'")]+)\1\)/g, (m, q, u) => 'url(' + abs(u) + ')');
    doc.querySelectorAll('input').forEach(i => { if (i.type !== 'password') i.setAttribute('value', i.value); });
    const el = doc.documentElement.cloneNode(true);
    el.querySelectorAll('script,noscript,link[rel=stylesheet],link[rel=preload],link[rel=modulepreload],style,iframe').forEach(n => n.remove());
    el.querySelectorAll('[src]').forEach(n => n.setAttribute('src', abs(n.getAttribute('src'))));
    el.querySelectorAll('[srcset]').forEach(n => n.removeAttribute('srcset'));
    el.querySelectorAll('[href]').forEach(n => n.setAttribute('href', abs(n.getAttribute('href'))));
    return { css, html: el.outerHTML };
  };
  const gz = async s => { const cs = new Blob([s]).stream().pipeThrough(new CompressionStream('gzip')); const buf = new Uint8Array(await new Response(cs).arrayBuffer()); let b = ''; for (let i = 0; i < buf.length; i += 0x8000) b += String.fromCharCode.apply(null, buf.subarray(i, i + 0x8000)); return btoa(b); };
  const sha = async s => [...new Uint8Array(await crypto.subtle.digest('SHA-1', new TextEncoder().encode(s)))].slice(0, 6).map(b => b.toString(16).padStart(2, '0')).join('');
  const out = { __map: {} };
  for (const [path, name, where, label] of jobs) {
    const f = document.createElement('iframe');
    f.style.cssText = `position:fixed;left:-3000px;top:0;width:${W}px;height:${H}px;border:0`;
    document.body.appendChild(f);
    await new Promise(res => { f.onload = res; f.src = path; setTimeout(res, 12000); });
    await new Promise(r => setTimeout(r, 3500));
    const d = f.contentDocument;
    if (where) { const c = [...d.querySelectorAll('button,a,[role=button]')].filter(e => vis(d, e) && (e.innerText || '').trim().replace(/\s+/g, ' ') === label && (where === 'top' ? e.getBoundingClientRect().y < 72 : e.getBoundingClientRect().x < 220)); if (c[0]) { c[0].click(); await new Promise(r => setTimeout(r, 1300)); } }
    const p = await snap(d, f.contentWindow); f.remove();
    const key = name || path.replace(/^\//, '').replace(/\//g, '_'); const id = await sha(p.css);
    out.__map[key] = id; if (!out['css:' + id]) out['css:' + id] = await gz(p.css); out[key] = await gz(p.html);
  }
  window.__out = out; return Object.fromEntries(Object.entries(out).filter(([k]) => k !== '__map').map(([k, v]) => [k, v.length]));
};
