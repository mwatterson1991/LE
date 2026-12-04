#!/usr/bin/env python3
"""Render the intros and outros: the logo animating in on each field. Usage: python3 build.py   (from anywhere)
Needs Playwright and ffmpeg. Writes ../<name>.mp4 and ../<name>.jpg (the settled frame, used as the poster)."""
import os, subprocess, socket, sys, time, tempfile
from playwright.sync_api import sync_playwright
SRC = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.dirname(SRC); REPO = os.path.abspath(os.path.join(SRC, '..', '..', '..'))
W, H, FPS = 1920, 1080, 30
CLIPS = [('logo-white', 'field=white'), ('logo-black', 'field=black'), ('mark-white', 'field=white&mark=1'), ('mark-black', 'field=black&mark=1'),
         ('logo-sky', 'field=../../img/sky-2.jpg'), ('logo-water', 'field=../../brand/nature-water.jpg')]
s = socket.socket(); s.bind(('127.0.0.1', 0)); port = s.getsockname()[1]; s.close()
srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(port), '--bind', '127.0.0.1'], cwd=REPO, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(.8)
try:
    with sync_playwright() as p:
        b = p.chromium.launch()
        for name, qs in CLIPS:
            pg = b.new_page(viewport={'width': W, 'height': H}); pg.goto(f'http://127.0.0.1:{port}/assets/logo/src/logo.html?still&{qs}'); pg.wait_for_function('window.READY===true'); pg.wait_for_timeout(400)
            dur = pg.evaluate('DUR'); tmp = tempfile.mkdtemp(); n = int(dur * FPS)
            for i in range(n + 1):
                pg.evaluate(f'seek({i / FPS})'); pg.screenshot(path=f'{tmp}/{i:04d}.png')
            subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', str(FPS), '-i', f'{tmp}/%04d.png', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-movflags', '+faststart', f'{OUT}/{name}.mp4'], check=True)
            subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'{tmp}/{n:04d}.png', '-q:v', '2', f'{OUT}/{name}.jpg'], check=True)
            print(name, n + 1, 'frames'); pg.close()
        b.close()
finally: srv.terminate()
