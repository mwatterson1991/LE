# Loads each captured page (real code), tags the nav pieces, trims what is far below the fold, saves it for the film.
import json, re
from playwright.sync_api import sync_playwright
SNAP='/home/claude/snap/'
pages=['expert_dashboard','home','livestreams','jobs','expert_inbox','notifications','expert_profile_background','expert_opportunities','expert_livestreams','expert_calendar_appointments_upcoming','expert_earnings','expert_reviews','expert_discount-codes','expert_analytics','expert_referrals']
JS=r'''
() => {
  const R=e=>e.getBoundingClientRect();
  // top nav links and left nav links, by where they sit
  const links=[...document.querySelectorAll('a[href],button')].filter(a=>{const r=R(a);return r.width>0&&r.height>0});
  const info={top:[],left:[]};
  for(const a of links){const r=R(a);let t=(a.innerText||'').trim().replace(/\s+/g,' ').replace(/^(New |\d+ )+/,''); if(/Messages$/.test(t)) t='Messages'; const href=a.getAttribute('href')||'';
    if(r.y<72&&r.x>600&&r.x<1340&&t){a.setAttribute('data-le-top',t);info.top.push(t);}
    else if(r.x<220&&r.y>=72&&r.y<640&&t&&r.width>150&&(/\/expert\//.test(href)||t==='Offerings')){a.setAttribute('data-le-left',t);info.left.push(t);} }
  const s=document.querySelector('input[placeholder*="Search"]'); if(s){(s.closest('form')||s.parentElement).setAttribute('data-le','search');info.search=true;}
  // main content: the block under the header, right of the left nav
  const hasLeft=info.left.length>3; let m=document.elementFromPoint(hasLeft?700:720,300);
  while(m&&m.parentElement&&m.parentElement!==document.body){const pr=R(m.parentElement); if(pr.y<60||(hasLeft&&pr.x<200)) break; m=m.parentElement;}
  if(m){m.setAttribute('data-le','main');const r=R(m);info.main=[Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)];}
  // trim what is far below the fold
  let cut=0; const walk=el=>{for(const c of [...el.children]){const r=R(c); if(r.height>0&&r.top>1300){c.remove();cut++;} else walk(c);}}; walk(document.body);
  document.querySelectorAll('img').forEach(i=>{i.removeAttribute('loading');});
  info.cut=cut; info.htmlAttrs=[...document.documentElement.attributes].map(a=>[a.name,a.value]); info.bodyAttrs=[...document.body.attributes].map(a=>[a.name,a.value]);
  info.body=document.body.innerHTML; return info;
}'''
out={}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-proxy-server"])
    pg=b.new_page(viewport={"width":1440,"height":900})
    for n in pages:
        h=open(SNAP+n+'.html').read().replace('<head>','<head><meta charset="utf-8"><link rel="stylesheet" href="site.local.css">',1)
        open(SNAP+n+'.view.html','w').write('<!doctype html>'+h)
        pg.goto(f"file://{SNAP}{n}.view.html",wait_until="domcontentloaded"); pg.wait_for_timeout(700)
        info=pg.evaluate(JS); out[n]=info
        print(n,len(info['body'])//1024,'KB',len(info['top']),info['left'])
    b.close()
json.dump(out,open('pages.json','w'))
