#!/usr/bin/env python3
"""Render a remade GIF. Usage: python3 build.py cohort ladder ...  (no names = every GIF in scenes.js)   Writes ../<name>.mp4, ../<name>.gif and ../<name>.jpg (the settled frame)."""
import os, subprocess, socket, sys, time, tempfile
from playwright.sync_api import sync_playwright
SRC = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.dirname(SRC); REPO = os.path.abspath(os.path.join(SRC, '..', '..', '..')); FPS = 25
s = socket.socket(); s.bind(('127.0.0.1', 0)); port = s.getsockname()[1]; s.close()
srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(port), '--bind', '127.0.0.1'], cwd=REPO, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(.8)
try:
    with sync_playwright() as p:
        b = p.chromium.launch()
        names = sys.argv[1:] or __import__('re').findall(r"^'?([a-z-]+)'?\(A,tl\)", open(f'{SRC}/scenes.js').read(), __import__('re').M)
        for name in names:
            pg = b.new_page(viewport={'width': 1280, 'height': 720}); pg.goto(f'http://127.0.0.1:{port}/assets/gifs/src/gif.html?still&g={name}'); pg.wait_for_function('window.READY===true'); pg.wait_for_timeout(300)
            n = int(pg.evaluate('DURATION') * FPS); tmp = tempfile.mkdtemp()
            for i in range(n + 1): pg.evaluate(f'seek({i / FPS})'); pg.screenshot(path=f'{tmp}/{i:04d}.jpg', type='jpeg', quality=92)
            subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', str(FPS), '-i', f'{tmp}/%04d.jpg', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-movflags', '+faststart', f'{OUT}/{name}.mp4'], check=True)
            subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'{OUT}/{name}.mp4', '-vf', 'fps=15,scale=800:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=128:stats_mode=diff[p];[b][p]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle', f'{OUT}/{name}.gif'], check=True)
            os.replace(f'{tmp}/{n:04d}.jpg', f'{OUT}/{name}.jpg'); print(name, n + 1, 'frames'); pg.close()
        b.close()
finally: srv.terminate()
