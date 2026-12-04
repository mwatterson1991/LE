# Plays the film in real time with the network cut off (like the preview) and grabs a frame every second.
import sys, time
from playwright.sync_api import sync_playwright
from PIL import Image
src, out, secs = sys.argv[1], sys.argv[2], float(sys.argv[3])
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-proxy-server"])
    pg=b.new_page(viewport={"width":960,"height":540}); errs=[]
    pg.route("**/*", lambda r: r.abort() if r.request.url.startswith("http") else r.continue_())
    pg.on("pageerror",lambda e: errs.append(str(e)))
    pg.goto("file://"+src); pg.wait_for_function("window.__ready===true",timeout=120000)
    t0=time.time(); i=0; times=[]
    while time.time()-t0 < secs:
        target=t0+i*1.0
        if time.time()<target: time.sleep(target-time.time())
        pg.screenshot(path=f"{out}/rt{i:03d}.jpg",type="jpeg",quality=70); times.append(round(time.time()-t0,1)); i+=1
    info=pg.evaluate("({end:__end(), removed:A.filter(a=>a.replaceState==='removed').length, total:A.length, intro:getComputedStyle(document.querySelector('#intro')).opacity, introAnims:document.querySelector('#intro').getAnimations().map(a=>[a.playState,a.replaceState,Object.keys(a.effect.getKeyframes()[0]).filter(k=>!['offset','easing','composite','computedOffset'].includes(k)).join('+')])})")
    print(info, 'errors', errs[:3], 'frames', i)
    b.close()
