# Packs the film: real screens (their own code and styles), the product's fonts and images, all inside one file.
import base64, io, json, re, os, gzip, hashlib
from PIL import Image, ImageEnhance
LE='/home/claude/le/'; A='/home/claude/snap/assets/'; S='/home/claude/snap2/'
EXT=json.load(open('exts.json'))
pages=json.load(open('pages.json'))
def sha(u): return hashlib.sha1(u.encode()).hexdigest()
def css_film(css):
    css=re.sub(r',\s*url\(["\']?https?://[^)"\']+\.woff["\']?\)\s*format\(["\']woff["\']\)','',css)
    def rep(m):
        h=sha(m.group(1)); return 'url("le-asset:%s")'%h if h in EXT else m.group(0)
    return re.sub(r'url\(["\']?(https?://[^)"\']+)["\']?\)',rep,css)
CSS={i:css_film(open(S+'css/'+i+'.css').read()) for i in sorted({p['css'] for p in pages.values()})}
used=set()
for p in pages.values(): used|=set(re.findall(r'le-asset:([0-9a-f]{40})',p['body']))
cssused=set()
for c in CSS.values(): cssused|=set(re.findall(r'le-asset:([0-9a-f]{40})',c))
MIME={'jpg':'image/jpeg','png':'image/png','webp':'image/webp','gif':'image/gif','svg':'image/svg+xml','woff2':'font/woff2','avif':'image/avif','ico':'image/x-icon'}
def datauri(h, small_only=False):
    ext=EXT[h]; raw=open(A+h,'rb').read()
    if ext in('jpg','png','webp','avif'):
        try:
            im=Image.open(io.BytesIO(raw)); w,hh=im.size
            alpha = im.mode in('RGBA','LA','P') and ('transparency' in im.info or im.mode in('RGBA','LA'))
            if max(w,hh)>1000 or (len(raw)>160000):
                k=min(1,1000/max(w,hh)); im=im.resize((max(1,round(w*k)),max(1,round(hh*k))),Image.LANCZOS)
                b=io.BytesIO()
                if alpha: im.save(b,'PNG',optimize=True); ext='png'
                else: im.convert('RGB').save(b,'JPEG',quality=82); ext='jpg'
                raw=b.getvalue()
        except Exception: pass
    if small_only and ext!='woff2' and len(raw)>140000: return None
    return 'data:%s;base64,%s'%(MIME[ext],base64.b64encode(raw).decode())
ASSETS={}
for h in used:
    if h in EXT: ASSETS[h]=datauri(h)
for h in cssused:
    if h in EXT and h not in ASSETS:
        d=datauri(h,small_only=True)
        if d: ASSETS[h]=d
def b64(p): return base64.b64encode(open(LE+p,'rb').read()).decode()
im=Image.open(LE+'assets/brand/nature-water.jpg').convert('RGB').resize((1920,1080),Image.LANCZOS)
im=ImageEnhance.Brightness(im).enhance(0.78); buf=io.BytesIO(); im.save(buf,'JPEG',quality=74); WATER=base64.b64encode(buf.getvalue()).decode()
payload=base64.b64encode(gzip.compress(json.dumps({'pages':pages,'css':CSS}).encode(),9)).decode()
html=open('film.src.html').read()
html=html.replace('%%WATER%%',WATER).replace('%%SEASON%%',b64('fonts/SeasonMix-Medium.woff2')).replace('%%MACANM%%',b64('fonts/Macan-Medium-Q.woff2'))
html=html.replace('%%LOGO%%',open(LE+'assets/brand/logo-white.svg').read())
html=html.replace('%%PAYLOAD%%',payload).replace('%%ASSETS%%',json.dumps(ASSETS).replace('</','<\\/'))
out=os.environ.get('OUT','Leland Platform Tour v3.html')
open(out,'w').write(html)
print('file',round(len(html)/1e6,2),'MB | screens',len(pages),'| styles',len(CSS),'| images+fonts inside',len(ASSETS),round(sum(len(v) for v in ASSETS.values())/1e6,2),'MB | packed code',round(len(payload)/1e6,2),'MB')
print('outside addresses left in code:',len(re.findall(r'(?<!xmlns=")(?<!xlink=")https?://',''.join(p['body'] for p in pages.values()))), 'in styles:',sum(len(re.findall(r'url\(["\']?https?://',c)) for c in CSS.values()))
