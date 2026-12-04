# Gives every downloaded asset a proper file ending, so the browser treats svg, png, jpg and fonts correctly.
import glob,os,json,shutil
from PIL import Image
A='/home/claude/snap/assets/'; E={}
for f in glob.glob(A+'*'):
    b=os.path.basename(f)
    if '.' in b or len(b)!=40: continue
    head=open(f,'rb').read(600)
    ext=None
    if head[:4]==b'wOF2': ext='woff2'
    elif b'<svg' in head or head.lstrip()[:5]==b'<?xml': ext='svg'
    else:
        try: ext={'JPEG':'jpg','PNG':'png','WEBP':'webp','GIF':'gif','AVIF':'avif','ICO':'ico'}.get(Image.open(f).format)
        except Exception: ext=None
    if not ext: continue
    E[b]=ext
    if not os.path.exists(f+'.'+ext): shutil.copy(f,f+'.'+ext)
json.dump(E,open('exts.json','w'))
import collections; print(collections.Counter(E.values()))
