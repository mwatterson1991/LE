import base64, io, json, re
from PIL import Image, ImageEnhance
LE='/home/claude/le/'
def b64(p): return base64.b64encode(open(LE+p,'rb').read()).decode()
im=Image.open(LE+'assets/brand/nature-water.jpg').convert('RGB').resize((1920,1080),Image.LANCZOS)
im=ImageEnhance.Brightness(im).enhance(0.78); buf=io.BytesIO(); im.save(buf,'JPEG',quality=72); WATER=base64.b64encode(buf.getvalue()).decode()
css=open('/home/claude/snap/site.css').read()
css=re.sub(r'@font-face\s*{[^}]*}','',css)
def face(fam,file,w): return '@font-face{font-family:%s;src:url(data:font/woff2;base64,%s) format("woff2");font-weight:%s;font-style:normal}'%(fam,b64('fonts/'+file),w)
css+= face('Macan','Macan-Book.woff2','300 449')+face('Macan','Macan-Medium.woff2','450 549')+face('Macan','Macan-SemiBold.woff2','550 900')+face('Season','SeasonMix-Medium.woff2','100 900')
pages=json.load(open('pages.json'))
slim={k:{'h':v['htmlAttrs'],'b':v['bodyAttrs'],'body':v['body']} for k,v in pages.items()}
esc=lambda s: s.replace('</','<\\/')
html=open('film2.src.html').read()
html=html.replace('%%WATER%%',WATER).replace('%%SEASON%%',b64('fonts/SeasonMix-Medium.woff2')).replace('%%MACANM%%',b64('fonts/Macan-Medium-Q.woff2'))
html=html.replace('%%LOGO%%',open(LE+'assets/brand/logo-white.svg').read())
html=html.replace('%%PAGES%%',esc(json.dumps(slim))).replace('%%CSS%%',esc(json.dumps(css)))
open('Leland Platform Tour v2.html','w').write(html); print(len(html)//1024,'KB')
