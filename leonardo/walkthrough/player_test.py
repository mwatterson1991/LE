# Tests the player the way a person would use it: pause, drag the slider, step with keys, play on, replay at the end.
import sys, time
from playwright.sync_api import sync_playwright
src=sys.argv[1]; out=sys.argv[2]
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome",args=["--no-proxy-server"])
    pg=b.new_page(viewport={"width":1280,"height":720})
    pg.route("**/*", lambda r: r.abort() if r.request.url.startswith("http") else r.continue_())
    pg.goto("file://"+src); pg.wait_for_function("window.__ready===true",timeout=120000)
    S=lambda: pg.evaluate("__state()")
    time.sleep(3); a=S(); print('plays on load:',a['playing'],'| at %.1fs'%a['t'],'| player hidden while untouched:',not a['bar'])
    pg.mouse.move(600,300); time.sleep(.3); print('player shows on mouse move:',S()['bar'])
    pg.keyboard.press('Space'); t1=S()['t']; time.sleep(1.2); s=S(); print('space pauses:',not s['playing'],'| time held still:',abs(s['t']-t1)<0.01,'| label:',s['label'],'|',s['time'])
    # drag the slider to the middle
    box=pg.locator('#track').bounding_box(); y=box['y']+box['height']/2
    pg.mouse.move(box['x']+box['width']*0.2,y); pg.mouse.down(); pg.mouse.move(box['x']+box['width']*0.5,y,steps=8); pg.mouse.up(); s=S()
    print('slider drag to the middle: at %.1fs of %.1fs'%(s['t'],s['end']),'| still paused:',not s['playing'],'|',s['time']); pg.screenshot(path=out+'/player_mid.jpg',type='jpeg',quality=80)
    pg.keyboard.press('ArrowRight'); pg.keyboard.press('ArrowRight'); pg.keyboard.press('Shift+ArrowLeft'); s2=S(); print('arrows step: +2s then -0.1s = %+.1fs'%(s2['t']-s['t']))
    pg.mouse.click(640,300); time.sleep(1.5); s3=S(); print('click on the film plays on:',s3['playing'],'| moved %.1fs in 1.5s'%(s3['t']-s2['t']))
    # jump back to a spot already played: nothing may be left over from later in the film
    pg.mouse.click(box['x']+box['width']*0.1,y); time.sleep(1.0); s4=S(); print('jump back while playing: at %.1fs, playing:'%s4['t'],s4['playing'])
    stuck=pg.evaluate("(()=>{const T=__state().t; return A.filter(a=>{const st=a.playState; return (T*1000<a.endsAt&&st!=='running')||(T*1000>=a.endsAt&&st==='running');}).length})()"); print('animations in the wrong state after the jump:',stuck)
    pg.screenshot(path=out+'/player_back.jpg',type='jpeg',quality=80)
    # to the end, then replay
    pg.mouse.click(box['x']+box['width']*0.985,y); time.sleep(2.5); s5=S(); print('at the end: playing',s5['playing'],'| label:',s5['label'],'|',s5['time'],'| player shown:',s5['bar'])
    pg.locator('#pp').click(); time.sleep(1.5); s6=S(); print('replay: playing',s6['playing'],'| at %.1fs'%s6['t'])
    b.close()
