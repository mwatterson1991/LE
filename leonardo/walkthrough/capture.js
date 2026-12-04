// Run in the person's browser while they are signed in to Leland.
// Copies the real page code and styles of each screen, with no screenshots.
// Usage: await leCapture(['/expert/dashboard', '/expert/calendar/appointments/upcoming'])
// Result: window.__gz holds each screen (gzip + base64) and the shared styles under "css".
window.leCapture = async (paths) => {
  const snap = async (doc, win) => {
    const abs = u => { try { return new URL(u, win.location.href).href } catch { return u } };
    let css = '';
    for (const s of doc.styleSheets) {
      try { css += [...s.cssRules].map(r => r.cssText).join('\n') + '\n'; }
      catch (e) { if (s.href) { try { css += await (await fetch(s.href)).text() + '\n'; } catch (e2) {} } }
    }
    css = css.replace(/url\((['"]?)(?!data:|https?:|#)([^'")]+)\1\)/g, (m, q, u) => 'url(' + abs(u) + ')');
    const el = doc.documentElement.cloneNode(true);
    el.querySelectorAll('script,noscript,link[rel=stylesheet],link[rel=preload],link[rel=modulepreload],style,iframe').forEach(n => n.remove());
    el.querySelectorAll('[src]').forEach(n => n.setAttribute('src', abs(n.getAttribute('src'))));
    el.querySelectorAll('[srcset]').forEach(n => n.removeAttribute('srcset'));
    el.querySelectorAll('[href]').forEach(n => n.setAttribute('href', abs(n.getAttribute('href'))));
    return { css, html: el.outerHTML };
  };
  const gz = async s => { const cs = new Blob([s]).stream().pipeThrough(new CompressionStream('gzip')); const buf = new Uint8Array(await new Response(cs).arrayBuffer()); let b = ''; for (let i = 0; i < buf.length; i += 0x8000) b += String.fromCharCode.apply(null, buf.subarray(i, i + 0x8000)); return btoa(b); };
  const pages = {};
  for (const p of paths) {
    const f = document.createElement('iframe');
    f.style.cssText = 'position:fixed;left:-3000px;top:0;width:1440px;height:900px;border:0';
    document.body.appendChild(f);
    await new Promise(res => { f.onload = res; f.src = p; setTimeout(res, 12000); });
    await new Promise(r => setTimeout(r, 3500));
    pages[p] = await snap(f.contentDocument, f.contentWindow);
    f.remove();
  }
  const seen = new Set(); let css = '';
  for (const v of Object.values(pages)) for (const line of v.css.split('\n')) if (!seen.has(line)) { seen.add(line); css += line + '\n'; }
  window.__gz = { css: await gz(css) };
  for (const [k, v] of Object.entries(pages)) window.__gz[k] = await gz(v.html);
  return Object.fromEntries(Object.entries(window.__gz).map(([k, v]) => [k, v.length]));
};
