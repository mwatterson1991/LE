# Rebuilds each captured screen from its real code, then gets it ready for the film:
#  - tags the nav, removes the category bar, trims what sits far below the fold
#  - wraps every piece of text so the film can show it as words or as a line
#  - scrambles every word the film will never show, so the file only holds the words on screen
#  - drops client pictures on private screens, and points the rest at embedded copies
import json, re, os, hashlib, glob
from playwright.sync_api import sync_playwright
S='/home/claude/snap2/'; A='/home/claude/snap/assets/'
MAP=json.load(open(S+'map.json'))
# pictures that are mostly words (a screenshot of text in someone's post). Listed by the maker after looking at the frames.
WORDY=json.load(open('wordy.json')) if os.path.exists('wordy.json') else {}
# the few labels on each screen that say what the screen is for, in order of importance. Picked by the maker, screen by screen.
KEEP=json.load(open('keep.json')) if os.path.exists('keep.json') else {}
# empty areas to fill with plain shapes (rows of a circle, two lines and a small box), or a real row to repeat. Listed by the maker.
FILL=json.load(open('fill.json')) if os.path.exists('fill.json') else {}
PRIVATE={'expert_inbox','notifications','expert_opportunities','expert_earnings','expert_reviews','expert_discount-codes','expert_analytics','expert_referrals'}
def sha(u): return hashlib.sha1(u.encode()).hexdigest()
EXT=json.load(open('exts.json'))
def local(u):
    h=sha(u.replace('&amp;','&'))
    return ('file://'+A+h+'.'+EXT[h]) if h in EXT else None
def css_local(css):
    css=re.sub(r',\s*url\(["\']?https?://[^)"\']+\.woff["\']?\)\s*format\(["\']woff["\']\)','',css)
    def rep(m):
        l=local(m.group(1)); return 'url("%s")'%l if l else m.group(0)
    return re.sub(r'url\(["\']?(https?://[^)"\']+)["\']?\)',rep,css)
def html_local(h):
    def img(m):
        l=local(m.group(2)); return m.group(1)+(l or 'data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==')+'"'
    h=re.sub(r'(<img[^>]*\ssrc=")([^"]+)"',img,h)
    def bg(m):
        l=local(m.group(2)); return m.group(1)+(l or m.group(2))
    return re.sub(r'(url\((?:&quot;|["\'])?)(https?://[^)"\'&]+(?:&amp;[^)"\'&]+)*)',bg,h)
JS=r'''
([priv,name,wordy,open,keepList,fills]) => {
  const R=e=>e.getBoundingClientRect(); const BLANK='data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==';
  const hit=e=>{const r=R(e); if(!r.width||!r.height) return false; const h=document.elementFromPoint(Math.min(innerWidth-1,r.x+r.width/2),r.y+r.height/2); return h&&(e===h||e.contains(h)||h.contains(e));};
  const info={top:[],left:[]};
  // 1. the nav, by where it sits on screen
  for(const a of document.querySelectorAll('a[href],button,[role=button]')){ if(!hit(a)) continue; const r=R(a);
    let t=(a.innerText||'').trim().replace(/\s+/g,' '); const href=a.getAttribute('href')||'';
    if(r.y<72&&r.x>420&&r.x<innerWidth-110&&t&&r.height>40){ t=t.replace(/^(New |\d+ )+/,'').replace(/ New$/,''); if(/Messages$/.test(t)) t='Messages'; a.setAttribute('data-le-top',t);info.top.push(t);}
    else if(r.x<220&&r.y>=72&&r.y<700&&t&&r.width>150&&r.height<60&&(/\/expert\//.test(href)||t==='Offerings')){ t=t.replace(/^(\d+ )+/,''); a.setAttribute('data-le-left',t);info.left.push(t);} }
  const s=[...document.querySelectorAll('input')].find(i=>/Search Leland/i.test(i.placeholder||'')&&hit(i)); if(s){let box=s; while(box.parentElement&&R(box.parentElement).width<420&&R(box.parentElement).height<60) box=box.parentElement; box.setAttribute('data-le','search');info.search=[Math.round(R(box).x),Math.round(R(box).width)];}
  const hasLeft=info.left.length>3; let m=document.elementFromPoint(hasLeft?700:640,360);
  while(m&&m.parentElement&&m.parentElement!==document.body){const pr=R(m.parentElement); if(pr.y<60||(hasLeft&&pr.x<200)) break; m=m.parentElement;}
  // an open menu (Browse) sits on top of the page; note it before anything moves
  let menu=null; if(/-open$/.test(name)&&!hasLeft&&m&&R(m).width<700){ menu=m; }
  const page=document.querySelector('main#main-content')||(menu?null:m);
  if(page){page.setAttribute('data-le','main');const r=R(page);info.main=[Math.round(r.x),Math.round(r.y),Math.round(r.width)];}
  // 2. the category bar under the top nav goes, and the page moves up to close the gap
  info.bar=0; for(const n of document.querySelectorAll('nav')){const r=R(n); if(r.top>=70&&r.top<80&&r.height>20&&r.height<60&&r.width>900){n.remove();info.bar++;}}
  if(info.bar&&page){ const gap=R(page).top-72; if(gap>0){ let fixed=false;
      for(let a=page;a&&a!==document.documentElement&&!fixed;a=a.parentElement){ const cs=getComputedStyle(a);
        for(const prop of ['paddingTop','marginTop']){ const v=parseFloat(cs[prop]); if(v>=gap){a.style[prop]=(v-gap)+'px';fixed=true;break;} }
        if(!fixed){ let p=a.previousElementSibling; while(p&&!fixed){ // a spacer that was sized for nav + bar is resized for the nav alone
            const tall=[p,...p.querySelectorAll('*')].filter(e=>getComputedStyle(e).position==='static'&&Math.abs(R(e).height-(72+gap))<1.5);
            if(tall.length){ for(const e of tall.reverse()){e.style.height='72px';e.style.minHeight='0';} fixed=true; } p=p.previousElementSibling; } } }
      info.gap=[gap,Math.round(R(page).top)]; } }
  // 2b. an empty area gets plain shapes in the pattern a full list has: a circle, two lines, a short line and a small box per row.
  //     Shapes only. No made-up words, names or numbers. A list that has one real row repeats that row instead.
  info.fills=0;
  { const se=document.querySelector('[class*="border-leland-gray-stroke"]'); const stroke=se?getComputedStyle(se).borderTopColor:'#e5e5e5';
    const A=[168,132,188,150], B=[104,148,92,124], C=[72,56,88,64];
    const bar=w=>`<i style="display:block;height:6px;width:${w}px;max-width:100%;background:rgba(34,34,34,.24)"></i>`;
    const row=(k,last)=>`<div style="display:flex;align-items:center;gap:16px;padding:18px 0;${last?'':'border-bottom:1px solid '+stroke}"><span style="width:40px;height:40px;border-radius:50%;background:#e3e3e6;flex:none"></span><span style="flex:1;min-width:0;display:flex;flex-direction:column;gap:10px">${bar(A[k%4])}${bar(B[k%4])}</span><span style="margin-right:56px">${bar(C[k%4])}</span><span style="width:84px;height:32px;border-radius:8px;border:1px solid ${stroke};flex:none"></span></div>`;
    for(const f of fills){
      if(f.repeat){ const src=document.querySelector(f.repeat); if(!src) continue; let after=src;
        for(let k=0;k<f.times;k++){ const c=src.cloneNode(true); const tw=document.createTreeWalker(c,NodeFilter.SHOW_TEXT); let n,i=0;
          while(n=tw.nextNode()){ const t=n.nodeValue.trim(); if(t.length>3){ const L=Math.max(3,Math.round(t.length*[0.72,1.18,0.86,1.3][(i+k)%4])); n.nodeValue=(t+' '+t).slice(0,L); } i++; }
          after.after(c); after=c; info.fills++; } continue; }
      const tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT); let n,el=null; while(n=tw.nextNode()){ if(n.nodeValue.trim().startsWith(f.find)&&R(n.parentElement).width>0){el=n.parentElement;break;} }
      if(!el) continue; for(let k=0;k<(f.up||0);k++) el=el.parentElement;
      const box=document.createElement('div'); box.setAttribute('data-le-fill',''); if(f.box) box.style.cssText=`border:1px solid ${stroke};border-radius:12px;padding:2px 24px;background:#fff`;
      box.innerHTML=Array.from({length:f.rows},(_,k)=>row(k,k===f.rows-1)).join(''); el.replaceWith(box); info.fills++; } }
  // 3. nothing far below the fold is kept
  let cut=0; const walk=el=>{for(const c of [...el.children]){const r=R(c); if(r.height>0&&r.top>700){c.remove();cut++;} else walk(c);}}; walk(document.body);
  // 4. the page's own heading, when it is short enough to read at a glance
  let head=null; if(page){ const fs=h=>parseFloat(getComputedStyle(h).fontSize);
    const hs=[...page.querySelectorAll('h1,h2')].filter(h=>{const r=R(h);return r.width>0&&r.top>=60&&r.top<560;});
    head=hs.find(h=>h.tagName==='H1')||hs.filter(h=>fs(h)>=30).sort((a,b)=>fs(b)-fs(a))[0]||null;
    if(head){const t=head.innerText.trim().replace(/\s+/g,' '); if(t.split(' ').length>10||(priv&&/\d/.test(t))) head=null; else info.head=t;} }
  // 5. names on private screens, so the build can prove none is left
  if(priv&&page) info.names=[...new Set([...page.querySelectorAll('img[alt],[aria-label]')].map(e=>(e.getAttribute('alt')||e.getAttribute('aria-label')||'').replace(/^(Message|View|Open) /,'').replace(/'s profile$/,'').trim()).filter(t=>/^[A-Z][a-z]+ [A-Z]/.test(t)&&t.length<40))];
  // 6. every piece of text gets a wrapper. The film shows a wrapper as words or as a line.
  const SKIP=new Set(['SCRIPT','STYLE','NOSCRIPT','TEXTAREA','SELECT','OPTION','TITLE','TEMPLATE']);
  const L='etaoinshrdlucmfwyp'; const rnd=()=>L[Math.floor(Math.random()*L.length)];
  const scramble=t=>t.replace(/[A-Za-z]/g,c=>c===c.toUpperCase()?rnd().toUpperCase():rnd()).replace(/[0-9]/g,()=>String(Math.floor(Math.random()*10)));
  const mr=menu?R(menu):null;
  const tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT); const nodes=[]; while(tw.nextNode()) nodes.push(tw.currentNode);
  let wrapped=0, kept=0, scrubbed=0;
  for(const n of nodes){ const p=n.parentElement; if(!p||SKIP.has(p.tagName)) continue;
    if(p.closest('svg')){ n.nodeValue=scramble(n.nodeValue); continue; }
    if(!n.nodeValue.trim()) continue;
    const sp=document.createElement('span'); sp.className='le-t'; let keep=false;
    const t=p.closest('[data-le-top]'), l=p.closest('[data-le-left]');
    if(t){sp.setAttribute('data-nav','top');sp.setAttribute('data-item',t.getAttribute('data-le-top'));keep=true;}
    else if(l){sp.setAttribute('data-nav','left');sp.setAttribute('data-item',l.getAttribute('data-le-left'));keep=true;}
    else if(head&&head.contains(p)){sp.setAttribute('data-h','');keep=true;}
    else if(menu&&menu.contains(p)){const r=R(p); if(r.width&&r.x<mr.x+mr.width/2){sp.setAttribute('data-menu','a');keep=true;} }
    else if(page&&page.contains(p)){ const k=keepList.indexOf(n.nodeValue.trim().replace(/\s+/g,' ')); if(k>=0&&R(p).width>0){sp.setAttribute('data-keep',k);keep=true;info.labels=(info.labels||0)+1;} }
    if(keep) kept++; else { n.nodeValue=scramble(n.nodeValue); scrubbed++; }
    n.parentNode.insertBefore(sp,n); sp.appendChild(n); wrapped++; }
  info.wrapped=wrapped; info.kept=kept; info.scrubbed=scrubbed;
  const meImg=[...document.images].find(i=>R(i).y<72&&R(i).x>innerWidth-140&&R(i).width>0); const ownerName=meImg?(meImg.getAttribute('alt')||''):'';
  document.querySelectorAll('img[alt]').forEach(i=>i.setAttribute('data-le-alt',i.getAttribute('alt')));
  // 7. attributes can hold words too (labels, tooltips, links). They go everywhere except the nav.
  document.querySelectorAll('body *').forEach(e=>{ const nav=e.closest('[data-le-top],[data-le-left]');
    for(const a of ['title','aria-label','alt','data-tooltip','aria-description']) if(e.hasAttribute(a)&&!nav) e.setAttribute(a,'');
    if(e.tagName==='A'&&e.hasAttribute('href')) e.setAttribute('href','#'); });
  // 8. fields: the typed value and the hint become a line. Search keeps its hint, the film decides when it shows.
  const cv=document.createElement('canvas').getContext('2d'); info.fields=0;
  document.querySelectorAll('input:not([type=checkbox]):not([type=radio]):not([type=hidden]),textarea,select').forEach(i=>{ const r=R(i), cs=getComputedStyle(i);
    const isSearch=/Search Leland/i.test(i.placeholder||'');
    const text=i.tagName==='SELECT'?(i.selectedOptions[0]?i.selectedOptions[0].textContent.trim():''):(i.value||i.placeholder||'');
    if(r.width&&text){ cv.font=cs.fontWeight+' '+cs.fontSize+' '+cs.fontFamily; const room=r.width-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);
      i.setAttribute('data-le-ph',''); i.style.setProperty('--le-pw',Math.round(Math.min(room,cv.measureText(text).width))+'px'); i.style.setProperty('--le-px',cs.paddingLeft); info.fields++; }
    if(i.tagName==='SELECT'){ for(const o of i.options) o.textContent=scramble(o.textContent); }
    else if(!isSearch){ i.value=''; i.setAttribute('value',''); i.setAttribute('placeholder',''); if(i.tagName==='TEXTAREA') i.textContent=''; } });
  // 9. pictures: on a private screen a picture stays only if it is the account owner's own or is already shown on an open screen.
  //    A picture that is mostly words becomes a plain shape.
  const plain=i=>{i.setAttribute('src',BLANK);i.removeAttribute('srcset');i.style.background='#e3e3e6';};
  info.plain=0;
  if(priv&&page){ page.querySelectorAll('img').forEach(i=>{ const mine=ownerName&&i.getAttribute('data-le-alt')===ownerName, shownOpenly=open.some(h=>(i.getAttribute('src')||'').includes(h)); if(!mine&&!shownOpenly){plain(i);info.plain++;} });
    page.querySelectorAll('*').forEach(e=>{ if(e.style&&/url\(/.test(e.getAttribute('style')||'')) e.style.backgroundImage='none'; }); }
  document.querySelectorAll('img').forEach(i=>{ if(wordy.some(w=>(i.getAttribute('src')||'').includes(w))){plain(i);info.plain++;} i.removeAttribute('data-le-alt'); });
  document.querySelectorAll('img').forEach(i=>{i.removeAttribute('loading');i.removeAttribute('decoding'); const r=R(i); if(r.top>720||r.left>1290||r.right<-10||!r.width){i.setAttribute('src',BLANK);i.removeAttribute('srcset');} });
  // what fonts the screen really uses, for the report
  const fonts={}; const tw2=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT); let n; while(n=tw2.nextNode()){ if(!n.nodeValue.trim()||!n.parentElement) continue; const r=R(n.parentElement); if(!r.width||r.top>900) continue; const cs=getComputedStyle(n.parentElement); const k=cs.fontFamily.split(',')[0].replace(/"/g,'')+' '+cs.fontWeight; fonts[k]=(fonts[k]||0)+1; }
  info.fonts=fonts; info.loaded=[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family.replace(/"/g,'')+' '+f.weight);
  info.broken=[...document.images].filter(i=>hit(i)&&(!i.complete||!i.naturalWidth)&&!/^data:image\/gif/.test(i.src)).length;
  info.owner=ownerName;
  info.cut=cut; info.h=[...document.documentElement.attributes].map(a=>[a.name,a.value]); info.b=[...document.body.attributes].map(a=>[a.name,a.value]);
  info.body=document.body.innerHTML; return info;
}'''
out={}; report={}
with sync_playwright() as p:
    br=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-proxy-server","--allow-file-access-from-files"])
    pg=br.new_page(viewport={"width":1280,"height":900})
    pg.route("**/*", lambda r: r.abort() if r.request.url.startswith("http") else r.continue_())
    files=[f for f in sorted(glob.glob(S+'*.html')) if not f.endswith('.view.html')]
    files.sort(key=lambda f: os.path.basename(f)[:-5] in PRIVATE); OPEN=set()
    for f in files:
        n=os.path.basename(f)[:-5]; raw=open(f).read()
        cssid=MAP.get(n) or MAP.get('/'+n.replace('_','/'))
        if not cssid:
            cands=[k for k in MAP if k.strip('/').replace('/','_')==n]; cssid=MAP[cands[0]]
        css=css_local(open(S+'css/'+cssid+'.css').read())
        h=html_local(raw).replace('<head>','<head><meta charset="utf-8"><style>'+css.replace('</','<\\/')+'</style>',1)
        open(S+n+'.view.html','w').write('<!doctype html>'+h)
        pg.goto('file://'+S+n+'.view.html',wait_until='load'); pg.wait_for_timeout(900)
        info=pg.evaluate(JS, [n in PRIVATE, n, WORDY.get(n,[]), sorted(OPEN), KEEP.get(n,[]), FILL.get(n,[])])
        body=re.sub(r'file:///home/claude/snap/assets/([0-9a-f]{40})\.[a-z0-9]+',r'le-asset:\1',info.pop('body'))
        if n not in PRIVATE: OPEN|=set(re.findall(r'<img[^>]*le-asset:([0-9a-f]{40})',body))
        out[n]={'h':info['h'],'b':info['b'],'body':body,'css':cssid}
        report[n]={k:info[k] for k in info if k not in('h','b')}
        print(n.ljust(40),len(body)//1024,'KB | top',len(info['top']),'left',len(info['left']),'| bar removed',info['bar'],info.get('gap',''),'| heading',repr(info.get('head')),'| text',info['wrapped'],'kept',info['kept'],'| labels kept',info.get('labels',0),'of',len(KEEP.get(n,[])),'| areas filled',info['fills'],'| fields',info['fields'],'| plain shapes',info['plain'],'| broken',info['broken'])
    br.close()
names=sorted(set(sum([r.get('names',[]) for r in report.values()],[])))
owners={r.get('owner','') for r in report.values()}
approved=' | '.join(sum(KEEP.values(),[]))   # a label the maker approved by hand is not a private name, even if it looks like one
leaks=[(n,k) for n in names if n not in owners and n not in approved for k,v in out.items() if n in v['body']]
print('names seen on private screens:',len(names),'| still present somewhere in the film:',leaks if leaks else 'none')
assert not leaks, 'private names left in the film'
json.dump(out,open('pages.json','w')); json.dump(report,open('report.json','w'))
allf={}
for r in report.values():
    for k,v in r['fonts'].items(): allf[k]=allf.get(k,0)+v
print('fonts used on screen:',sorted(allf.items(),key=lambda x:-x[1])[:6]); print('fonts loaded:',sorted(set(sum([r['loaded'] for r in report.values()],[]))))
