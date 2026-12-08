#!/usr/bin/env python3
"""Film thumbnails: one hand-picked frame from each film. Usage: python3 tools/film-posters.py
Writes assets/films/posters/<id>.jpg (1920x1080) and sets each film's poster and `at` (the frame's time, where the hover preview starts) in data/manifest.json.
A film that is not 16:9 is cropped to 16:9 around FOCUS (0 = top of the frame, 1 = bottom); the hover preview is cropped the same way."""
import json, os, subprocess
from PIL import Image
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..')); P = f'{ROOT}/data/manifest.json'
# film id -> where in the film the frame is taken, as a share of its length
PICKS = {
 'film-leland-ai-assessment': 7.5 / 12,                         # the score on the laptop
 'film-leland-jobs-film-v31': 3.5 / 12,                         # the curated job list
 'film-leland-clips-launch-film-v8': 8.5 / 12,                  # the wall of clips
 'film-leland-self-paced-courses': 1.5 / 8,                    # the course card
 'film-leonardo-3': 1.5 / 8,                                    # LE
 'film-leland-gift-cards': 1.5 / 8,                             # both cards
 'film-onconversation': 4.5 / 12,                               # the expert about to reply
 'film-get-there-with-the-people-whove-been-there': 0.5 / 12,   # walking up to the court
 'film-community-outcomes-v4-preview': 2.5 / 12,                # the video post in the feed
 'v-your-next-move': 6.5 / 12,                                  # MBA, ringed by school marks
 'v-wherever': 7.5 / 12,                                        # two hands reaching
 'v-ai-tour': 10.5 / 12,                                        # Level up with AI
 'video-learn': 5.5 / 12,                                       # the question
 'video-momentum': 3.5 / 12,                                    # the signed offer
 'video-people': 0.5 / 12,                                      # the first expert card
}
FOCUS = {'video-people': .18}
W, H = 1920, 1080
m = json.load(open(P)); os.makedirs(f'{ROOT}/assets/films/posters', exist_ok=True)
for a in m['assets']:
    if a['id'] not in PICKS: continue
    src = f"{ROOT}/{a['src']}"
    d = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', src], capture_output=True, text=True).stdout.strip())
    t = round(d * PICKS[a['id']], 2); tmp = f'{ROOT}/assets/films/posters/_f.png'
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', str(t), '-i', src, '-frames:v', '1', tmp], check=True)
    f = Image.open(tmp).convert('RGB'); r = f.width / f.height
    s_ = max(W / f.width, H / f.height); big = f.resize((round(f.width * s_), round(f.height * s_)), Image.LANCZOS); fy = FOCUS.get(a['id'], .5)
    x0 = (big.width - W) // 2; y0 = round((big.height - H) * fy); out = big.crop((x0, y0, x0 + W, y0 + H))
    rel = f"assets/films/posters/{a['id']}.jpg"; out.save(f'{ROOT}/{rel}', quality=88); os.remove(tmp)
    a['poster'] = rel; a['at'] = t; a.pop('fit', None); a['focus'] = round(fy * 100); print(rel, t)
json.dump(m, open(P, 'w'), indent=1, ensure_ascii=True)
