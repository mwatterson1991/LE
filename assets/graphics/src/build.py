#!/usr/bin/env python3
"""Render the product graphics. Usage: python3 build.py   Writes ../<id>.png (2400x1800, transparent field) from graphics.html."""
import os, subprocess, socket, sys, time
from playwright.sync_api import sync_playwright
SRC = os.path.dirname(os.path.abspath(__file__)); OUT = os.path.dirname(SRC); REPO = os.path.abspath(os.path.join(SRC, '..', '..', '..'))
s = socket.socket(); s.bind(('127.0.0.1', 0)); port = s.getsockname()[1]; s.close()
srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(port), '--bind', '127.0.0.1'], cwd=REPO, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL); time.sleep(.8)
try:
    with sync_playwright() as p:
        b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1600, 'height': 1200}, device_scale_factor=1.5)
        pg.goto(f'http://127.0.0.1:{port}/assets/graphics/src/graphics.html?shot'); pg.wait_for_function('window.READY===true'); pg.wait_for_timeout(800)
        for el in pg.query_selector_all('section.g'):
            i = el.get_attribute('id'); el.screenshot(path=f'{OUT}/{i}.png', omit_background=True); print(i)
        b.close()
finally: srv.terminate()
