# Rebuilds each captured screen from its real code, tags the nav, trims far-below-the-fold content,
# scrubs private screens so no client detail is stored in the film, and points images at embedded copies.
import json, re, os, hashlib, glob
from playwright.sync_api import sync_playwright
S='/home/claude/snap2/'; A='/home/claude/snap/assets/'
MAP=json.load(open(S+'map.json'))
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
(priv) => {
  const R=e=>e.getBoundingClientRect();
  const hit=e=>{const r=R(e); if(!r.width||!r.height) return false; const h=document.elementFromPoint(Math.min(innerWidth-1,r.x+r.width/2),r.y+r.height/2); return h&&(e===h||e.contains(h)||h.contains(e));};
  const info={top:[],left:[]};
  for(const a of document.querySelectorAll('a[href],button,[role=button]')){ if(!hit(a)) continue; const r=R(a);
    let t=(a.innerText||'').trim().replace(/\s+/g,' ').replace(/^(New |\d+ )+/,''); if(/Messages$/.test(t)) t='Messages'; t=t.replace(/ New$/,'');
    const href=a.getAttribute('href')||'';
    if(r.y<72&&r.x>420&&r.x<innerWidth-110&&t&&r.height>40){a.setAttribute('data-le-top',t);info.top.push(t);}
    else if(r.x<220&&r.y>=72&&r.y<700&&t&&r.width>150&&r.height<60&&(/\/expert\//.test(href)||t==='Offerings')){a.setAttribute('data-le-left',t);info.left.push(t);} }
  const s=[...document.querySelectorAll('input')].find(i=>/Search Leland/i.test(i.placeholder||'')&&hit(i)); if(s){let box=s; while(box.parentElement&&R(box.parentElement).width<420&&R(box.parentElement).height<60) box=box.parentElement; box.setAttribute('data-le','search');info.search=[Math.round(R(box).x),Math.round(R(box).width)];}
  const hasLeft=info.left.length>3; let m=document.elementFromPoint(hasLeft?700:640,360);
  while(m&&m.parentElement&&m.parentElement!==document.body){const pr=R(m.parentElement); if(pr.y<60||(hasLeft&&pr.x<200)) break; m=m.parentElement;}
  if(m){m.setAttribute('data-le','main');const r=R(m);info.main=[Math.round(r.x),Math.round(r.y),Math.round(r.width)];}
  let cut=0; const walk=el=>{for(const c of [...el.children]){const r=R(c); if(r.height>0&&r.top>700){c.remove();cut++;} else walk(c);}}; walk(document.body);
  if(priv&&m){ info.names=[...new Set([...m.querySelectorAll('img[alt],[aria-label]')].map(e=>(e.getAttribute('alt')||e.getAttribute('aria-label')||'').replace(/^(Message|View|Open) /,'').replace(/'s profile$/,'').trim()).filter(t=>/^[A-Z][a-z]+ [A-Z]/.test(t)&&t.length<40))];
    // nothing private is kept: every word becomes random letters, every picture is dropped
    const L='etaoinshrdlucmfwyp'; const rnd=()=>L[Math.floor(Math.random()*L.length)];
    const tw=document.createTreeWalker(m,NodeFilter.SHOW_TEXT); const nodes=[]; while(tw.nextNode()) nodes.push(tw.currentNode);
    for(const n of nodes) n.nodeValue=n.nodeValue.replace(/[A-Za-z]/g,c=>c===c.toUpperCase()?rnd().toUpperCase():rnd()).replace(/[0-9]/g,()=>String(Math.floor(Math.random()*10)));
    m.querySelectorAll('img').forEach(i=>{i.setAttribute('src','data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==');i.style.background='#d9dade';i.removeAttribute('alt');});
    m.querySelectorAll('*').forEach(e=>{for(const a of ['title','aria-label','alt','href','value','placeholder','data-tooltip']) if(e.hasAttribute(a)) e.setAttribute(a,a==='href'?'#':'');
      if(e.style&&/url\(/.test(e.getAttribute('style')||'')) e.style.backgroundImage='none';});
    info.scrubbed=nodes.length;
  }
  document.querySelectorAll('img').forEach(i=>{i.removeAttribute('loading');i.removeAttribute('decoding'); const r=R(i); if(r.top>720||r.left>1290||r.right<-10||!r.width){i.setAttribute('src','data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==');} });
  if(!priv){ let cleared=0; document.querySelectorAll('input:not([type=checkbox]):not([type=radio])').forEach(i=>{ if(i.value&&!/Search/i.test(i.placeholder||'')){i.value='';i.setAttribute('value','');cleared++;} }); info.cleared=cleared; }
  // what fonts the screen really uses, for the report
  const fonts={}; const tw2=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT); let n; while(n=tw2.nextNode()){ if(!n.nodeValue.trim()||!n.parentElement) continue; const r=R(n.parentElement); if(!r.width||r.top>900) continue; const cs=getComputedStyle(n.parentElement); const k=cs.fontFamily.split(',')[0].replace(/"/g,'')+' '+cs.fontWeight; fonts[k]=(fonts[k]||0)+1; }
  info.fonts=fonts; info.loaded=[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family.replace(/"/g,'')+' '+f.weight);
  info.broken=[...document.images].filter(i=>hit(i)&&(!i.complete||!i.naturalWidth)&&!/^data:image\/gif/.test(i.src)).length;
  const me=[...document.images].find(i=>R(i).y<72&&R(i).x>innerWidth-140&&R(i).width>0); info.owner=me?(me.getAttribute('alt')||''):'';
  info.cut=cut; info.h=[...document.documentElement.attributes].map(a=>[a.name,a.value]); info.b=[...document.body.attributes].map(a=>[a.name,a.value]);
  info.body=document.body.innerHTML; return info;
}'''
out={}; report={}
with sync_playwright() as p:
    br=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-proxy-server","--allow-file-access-from-files"])
    pg=br.new_page(viewport={"width":1280,"height":900})
    pg.route("**/*", lambda r: r.abort() if r.request.url.startswith("http") else r.continue_())
    for f in sorted(glob.glob(S+'*.html')):
        if f.endswith('.view.html'): continue
        n=os.path.basename(f)[:-5]; raw=open(f).read()
        cssid=MAP.get(n) or MAP.get('/'+n.replace('_','/')) 
        if not cssid:
            cands=[k for k in MAP if k.strip('/').replace('/','_')==n]; cssid=MAP[cands[0]]
        css=css_local(open(S+'css/'+cssid+'.css').read())
        h=html_local(raw).replace('<head>','<head><meta charset="utf-8"><style>'+css.replace('</','<\\/')+'</style>',1)
        open(S+n+'.view.html','w').write('<!doctype html>'+h)
        pg.goto('file://'+S+n+'.view.html',wait_until='load'); pg.wait_for_timeout(900)
        info=pg.evaluate(JS, n in PRIVATE)
        body=re.sub(r'file:///home/claude/snap/assets/([0-9a-f]{40})\.[a-z0-9]+',r'le-asset:\1',info.pop('body'))
        out[n]={'h':info['h'],'b':info['b'],'body':body,'css':cssid}
        report[n]={k:info[k] for k in info if k not in('h','b')}
        print(n,len(body)//1024,'KB | top',len(info['top']),info['top'],'| left',len(info['left']),'| search',info.get('search'),'| main',info.get('main'),'| broken imgs',info['broken'],'| scrubbed',info.get('scrubbed','-'),'| fields cleared',info.get('cleared','-'))
    br.close()
names=sorted(set(sum([r.get('names',[]) for r in report.values()],[])))
owners={r.get('owner','') for r in report.values()}
leaks=[(n,k) for n in names if n not in owners for k,v in out.items() if n in v['body']]
print('names seen on private screens:',len(names),'| still present somewhere in the film:',leaks if leaks else 'none')
assert not leaks, 'private names left in the film'
json.dump(out,open('pages.json','w')); json.dump(report,open('report.json','w'))
allf={}; 
for r in report.values():
    for k,v in r['fonts'].items(): allf[k]=allf.get(k,0)+v
print('fonts used on screen:',sorted(allf.items(),key=lambda x:-x[1])[:10]); print('fonts loaded:',sorted(set(sum([r['loaded'] for r in report.values()],[]))))
