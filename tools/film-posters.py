#!/usr/bin/env python3
"""Film thumbnails: the film's name in Season on a brand photograph, one photograph per film. Usage: python3 tools/film-posters.py
Writes assets/films/posters/<id>.jpg (1920x1080) and points each film's poster at it in data/manifest.json."""
import json, os, subprocess, socket, sys, time
from playwright.sync_api import sync_playwright
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..')); P = f'{ROOT}/data/manifest.json'
# name on the card (the film's own name, without "film"/"video"), and the photograph behind it
POSTERS = {
 'film-leland-ai-assessment': ('AI assessment', 'assets/img/godrays-07.jpg'),
 'film-leland-jobs-film-v31': ('Jobs', 'assets/img/traveler.jpg'),
 'film-leland-clips-launch-film-v8': ('Clips', 'assets/brand/nature-clay.jpg'),
 'film-onconversation': ('One conversation', 'assets/brand/nature-water.jpg'),
 'film-get-there-with-the-people-whove-been-there': ('Get there', 'assets/img/crosswalk.jpg'),
 'film-community-outcomes-v4-preview': ('Community outcomes', 'assets/brand/nature-wheat.jpg'),
 'v-your-next-move': ('Your next move', 'assets/img/sky-2.jpg'),
 'v-wherever': ('Wherever you’re going', 'assets/brand/board-1.webp'),
 'v-ai-tour': ('Level up with AI', 'assets/img/godrays-03.jpg'),
 'video-learn': ('Learn', 'assets/brand/nature-trees.jpg'),
 'video-momentum': ('Momentum', 'assets/img/streaks.jpg'),
 'video-people': ('People', 'assets/brand/nature-flowers.jpg'),
}
HTML = """<!doctype html><meta charset=utf-8><style>
@font-face{font-family:Season;src:url(/fonts/SeasonMix-Medium.woff2)}
html,body{margin:0;height:100%}body{display:grid;place-items:center;background:#000 url('/%PHOTO') center/cover}
body:before{content:'';position:fixed;inset:0;background:rgba(0,0,0,.18)}
h1{position:relative;margin:0;font:500 150px/1 Season;letter-spacing:-.035em;color:#fff;text-align:center}
</style><h1>%NAME</h1>"""
s = socket.socket(); s.bind(('127.0.0.1', 0)); port = s.getsockname()[1]; s.close()
srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(port), '--bind', '127.0.0.1'], cwd=ROOT, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(.8)
m = json.load(open(P))
try:
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1920, 'height': 1080})
        for a in m['assets']:
            if a['id'] not in POSTERS: continue
            name, photo = POSTERS[a['id']]; out = f"assets/films/posters/{a['id']}.jpg"
            open(f'{ROOT}/assets/films/posters/_p.html', 'w').write(HTML.replace('%PHOTO', photo).replace('%NAME', name))
            pg.goto(f'http://127.0.0.1:{port}/assets/films/posters/_p.html?' + a['id']); pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(300)
            pg.screenshot(path=f'{ROOT}/{out}', type='jpeg', quality=88); a['poster'] = out; print(out)
        b.close()
finally:
    srv.terminate(); os.remove(f'{ROOT}/assets/films/posters/_p.html')
json.dump(m, open(P, 'w'), indent=1, ensure_ascii=True)
