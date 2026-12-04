# Full-size stills at chosen stops, for a close look. Usage: full.py "<film>" outdir 0+3,2+2,...
import sys
from playwright.sync_api import sync_playwright
src,out,want=sys.argv[1],sys.argv[2],sys.argv[3].split(',')
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-proxy-server"])
    pg=b.new_page(viewport={"width":1920,"height":1080})
    pg.route("**/*", lambda r: r.abort() if r.request.url.startswith("http") else r.continue_())
    pg.goto("file://"+src); pg.wait_for_function("window.__ready===true",timeout=120000); pg.wait_for_timeout(600)
    times=pg.evaluate("__times()")
    for w in want:
        i,off=w.split('+'); t=(times[int(i)][1] if int(i)>0 else 6.0)+float(off)
        pg.evaluate(f"__seek({t})"); pg.wait_for_timeout(400); pg.screenshot(path=f"{out}/full_{i}.jpg",type="jpeg",quality=80)
    b.close()
