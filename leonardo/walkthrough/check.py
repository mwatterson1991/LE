# Plays the film in real time with the network cut off (like the preview), grabs a frame every second,
# then reports: words on screen per stop against the limit, pictures that failed, anything requested from outside.
import sys, time, json
from playwright.sync_api import sync_playwright
src, out = sys.argv[1], sys.argv[2]; secs=float(sys.argv[3]) if len(sys.argv)>3 else 0
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-proxy-server"])
    pg=b.new_page(viewport={"width":960,"height":540}); errs=[]; outside=[]
    def route(r):
        if r.request.url.startswith("http"): outside.append(r.request.url[:80]); r.abort()
        else: r.continue_()
    pg.route("**/*", route); pg.on("pageerror",lambda e: errs.append(str(e)))
    pg.goto("file://"+src); pg.wait_for_function("window.__ready===true",timeout=120000)
    t0=time.time(); end=pg.evaluate("__end()"); secs=secs or end+1.5; i=0
    while time.time()-t0 < secs:
        target=t0+i*1.0
        if time.time()<target: time.sleep(target-time.time())
        pg.screenshot(path=f"{out}/rt{i:03d}.jpg",type="jpeg",quality=72); i+=1
    info=pg.evaluate("""({end:__end(), limit:__limit, words:__words(), removed:A.filter(a=>a.replaceState==='removed').length,
      intro:getComputedStyle(document.querySelector('#intro')).opacity,
      pics:STOPS.map(s=>{const d=s.frame.contentDocument; const im=[...d.images].filter(i=>{const r=i.getBoundingClientRect();return r.width>0&&r.top<620&&r.left<1280;}); return [im.length, im.filter(i=>!i.complete||!i.naturalWidth).length];}),
      fonts:[...new Set(STOPS.flatMap(s=>[...s.frame.contentDocument.fonts].filter(f=>f.status==='loaded').map(f=>f.family.replace(/"/g,'')+' '+f.weight)))].sort()})""")
    b.close()
w=info['words']; over=[x for x in w if x['words']>info['limit']]
print('length %.1fs | frames %d | page errors %d | outside requests %d | logo left on screen: %s'%(info['end'],i,len(errs),len(outside),'no' if float(info['intro'])<0.01 else 'YES'))
print('pictures in view %d, failed %d | product fonts: %s'%(sum(a for a,_ in info['pics']),sum(b for _,b in info['pics']),', '.join(info['fonts'])))
print('words on screen per stop (limit %d): %s'%(info['limit'],' '.join(str(x['words']) for x in w)))
print('most: %d | typical: %d | over the limit: %s'%(max(x['words'] for x in w),sorted(x['words'] for x in w)[len(w)//2],[ (x['stop'],x['words']) for x in over] or 'none'))
json.dump(info,open(out+'/check.json','w'))
if errs: print(errs[:3])
sys.exit(1 if over or errs or outside or sum(b for _,b in info['pics']) else 0)
