#!/usr/bin/env python3
"""Film the video templates. Usage: python3 build.py [name ...]  (no names = everything in list.json)
Writes ../<name>.mp4 and ../<name>.jpg (the poster, taken at the template's `p` seconds) and rewrites the io, scene and chart entries in data/manifest.json."""
import json, os, subprocess, socket, sys, time, tempfile, shutil
from playwright.sync_api import sync_playwright
SRC = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.dirname(SRC); REPO = os.path.abspath(os.path.join(SRC, '..', '..', '..')); FPS = 30
LIST = json.load(open(f'{SRC}/list.json')); names = sys.argv[1:] or [x['t'] for x in LIST]; durs = {}
s = socket.socket(); s.bind(('127.0.0.1', 0)); port = s.getsockname()[1]; s.close()
srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(port), '--bind', '127.0.0.1'], cwd=REPO, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(.8)
try:
    with sync_playwright() as p:
        b = p.chromium.launch()
        for x in LIST:
            name = x['t']
            if name not in names: continue
            pg = b.new_page(viewport={'width': 1280, 'height': 720}); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
            pg.goto(f'http://127.0.0.1:{port}/assets/templates/src/tpl.html?still&t={name}'); pg.wait_for_function('window.READY===true'); pg.wait_for_timeout(300)
            d = pg.evaluate('DURATION'); n = int(d * FPS); tmp = tempfile.mkdtemp()
            for i in range(n + 1): pg.evaluate(f'seek({i / FPS})'); pg.screenshot(path=f'{tmp}/{i:04d}.jpg', type='jpeg', quality=92)
            subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', str(FPS), '-i', f'{tmp}/%04d.jpg', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-movflags', '+faststart', f'{OUT}/{name}.tmp.mp4'], check=True)
            os.replace(f'{OUT}/{name}.tmp.mp4', f'{OUT}/{name}.mp4'); shutil.copy(f'{tmp}/{min(n, int(x["p"] * FPS)):04d}.jpg', f'{OUT}/{name}.jpg'); shutil.rmtree(tmp)
            print(name, round(d, 1), 's', errs or ''); pg.close()
        b.close()
finally: srv.terminate()
P = f'{REPO}/data/manifest.json'; m = json.load(open(P)); keep = [a for a in m['assets'] if a.get('group') not in ('io', 'scene', 'logo', 'chart')]
at = next((i for i, a in enumerate(m['assets']) if a.get('group') in ('io', 'scene', 'logo', 'chart')), len(keep)); at = min(at, len(keep)); new = []
for x in LIST:
    f = f'{OUT}/{x["t"]}.mp4'
    if not os.path.exists(f): continue
    d = float(subprocess.check_output(['ffprobe', '-v', '0', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]))
    new.append({'id': 'tpl-' + x['t'], 'type': 'video', 'group': x['kind'], 'title': x['title'], 'sub': x['sub'], 'src': f'assets/templates/{x["t"]}.mp4', 'poster': f'assets/templates/{x["t"]}.jpg', 'at': 0, 'duration': round(d, 1), 'ratio': '16/9', 'source': f'assets/templates/src/tpl.html?t={x["t"]}', 'tags': ['template', x['kind'], *x['title'].lower().replace(':', '').split()], **{k: x[k] for k in ('use', 'avoid', 'key', 'logos', 'colour') if k in x}})
m['assets'] = keep[:at] + new + keep[at:]; json.dump(m, open(P, 'w'), indent=1)
