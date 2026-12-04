import json,sys,gzip,base64,os
out='/home/claude/snap2/'
m=json.load(open(out+'map.json')) if os.path.exists(out+'map.json') else {}
for f in sys.argv[1:]:
    t=json.load(open(f))[0]['text'].split('\n\n(captured')[0].strip()
    obj=json.loads(json.loads(t).strip())
    for k,v in obj.items():
        if k=='__map': m.update(v); continue
        data=gzip.decompress(base64.b64decode(v)).decode('utf-8')
        if k.startswith('css:'): open(out+'css/'+k[4:]+'.css','w').write(data); print(k,len(data),data.count('{')==data.count('}'))
        else: open(out+k.strip('/').replace('/','_')+'.html','w').write(data); print(k,len(data))
json.dump(m,open(out+'map.json','w'))
