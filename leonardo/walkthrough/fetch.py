# Downloads the product's own fonts and images so the film carries them inside the file.
import json,re,os,hashlib,subprocess,glob,base64,collections,concurrent.futures as cf
S='/home/claude/snap2/'; A='/home/claude/snap/assets/'
urls=set()
for f in glob.glob(S+'*.html'):
    h=open(f).read()
    for m in re.finditer(r'<img[^>]*\ssrc="([^"]+)"',h): urls.add(m.group(1).replace('&amp;','&'))
    for m in re.finditer(r'url\((?:&quot;|["\'])?(https?://[^)"\'&]+(?:&amp;[^)"\'&]+)*)',h): urls.add(m.group(1).replace('&amp;','&'))
for f in glob.glob(S+'css/*.css'):
    for m in re.finditer(r'url\(["\']?(https?://[^)"\']+)',open(f).read()):
        if not m.group(1).endswith('.woff'): urls.add(m.group(1))
urls=[u for u in urls if u.startswith('http')]
# images the browser fetched for us (hosts the workspace cannot reach)
for jf in glob.glob('/home/claude/work*/browser_imgs*.json'):
    for u,d in json.load(open(jf)).items():
        p=A+hashlib.sha1(u.replace('&amp;','&').encode()).hexdigest()
        if not os.path.exists(p): open(p,'wb').write(base64.b64decode(d.split(',',1)[1])); open(p+'.type','w').write('image/jpeg')
def get(u):
    p=A+hashlib.sha1(u.encode()).hexdigest()
    if os.path.exists(p) and os.path.getsize(p)>0: return u,'have'
    r=subprocess.run(['curl','-s','-L','-o',p,'-m','40','-w','%{http_code} %{content_type}','-A','Mozilla/5.0 (Macintosh)',u],capture_output=True,text=True)
    code=r.stdout.split(' ')[0]
    if code!='200':
        try: os.remove(p)
        except: pass
    else: open(p+'.type','w').write(r.stdout.split(' ',1)[1] if ' ' in r.stdout else '')
    return u,code
res={}
with cf.ThreadPoolExecutor(8) as ex:
    for u,c in ex.map(get,urls): res[u]=c
print(len(urls),'addresses',collections.Counter(res.values()))
bad=[u for u,c in res.items() if c not in('200','have')]
json.dump(bad,open('missing.json','w'))
print('missing by host',collections.Counter(re.sub(r'^https?://([^/]+).*',r'\1',u) for u in bad))
