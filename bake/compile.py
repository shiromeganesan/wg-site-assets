import json,re,sys,subprocess,os,gzip
from playwright.sync_api import sync_playwright
from common import *
import glob,shutil
slug=sys.argv[1];os.chdir(HERE);os.makedirs('dist/b',exist_ok=True)
Xs=[json.load(open(f)) for f in sorted(glob.glob(f'out/{slug}.*.raw.json'))];X=Xs[0]
assert len({x['hash'] for x in Xs})==1,'保存の途中で記事が変わった'
for x in Xs[1:]:X['R'].update(x['R'])
assert set(X['R'])=={'c-sp','c-pc','w-sp','w-pc'},X['R'].keys()
src=set(X['srcst'])
import hashlib
SK=re.compile(r'^(wg-themelite|wg-fhold.*|fpbf.*|wg-align-guard|mz-fab-css|mz-share-css|mz-bar-css|mz-mid-css)$')
def css(S):
  o=[]
  for i,t in S['st']:
    if i+'|'+t in src or SK.match(i):continue
    if t.startswith('.wgmz .mz-like{') or '.wg-rkwait' in t or 'wg-hold body' in t or 'wg-ready' in t and 'opacity' in t:continue
    o.append(t)
  return '\n'.join(o)
chars=set()
import urllib.request
EX=re.search(r"var EX='([^']+)'",open('func.js').read())[1]
try:N=int(json.loads(subprocess.run(['curl','-sL',EX+'?a=like&s='+slug],capture_output=True,text=True).stdout)['n'])
except Exception as e:N=None
print('いいね',N)
for v,(S,sg) in X['R'].items():
  sg={int(k):x for k,x in sg.items()};keys={};ws=sorted(sg);rules=''
  for a,w in enumerate(ws):
    lo=0 if a==0 else w;hi=ws[a+1]-0.02 if a+1<len(ws) else 99999
    if not sg[w]:continue
    b=''
    for k,r in sg[w].items():
      n=keys.setdefault(k,len(keys)+1);b+=f'html body .wgmz:not(#zz0):not(#zz1):not(#zz2):not(#zz3):not(#zz4):not(#zz5):not(#zz6):not(#zz7):not(#zz8):not(#zz9) [data-bk="{n}"]{{{r}}}'
    rules+=f'@media(min-width:{lo}px) and (max-width:{hi}px){{{b}}}'
  secs={}
  for i,s in S['secs'].items():
    h=re.sub(r' data-bk="([^"]*)"',lambda m:(lambda q:f' data-bk="{keys[q]}"' if q in keys else '')(m[1].replace('&amp;','&').replace('&quot;','"').replace('&nbsp;','\xa0').replace('&lt;','<').replace('&gt;','>')),s['h'])
    secs[i]={'a':[x for x in s['a'] if x[0]!='id'],'h':h}
  hc=[x for x in S['html'].split() if x not in('wg-ready','wg-hold','wg-fhold','wg-rkc')]
  out='window.__wgBake='+json.dumps({'n':N,'h':X['hash'],'css':css(S)+rules,'hc':hc,'body':S['body'],'secs':secs},ensure_ascii=False,separators=(',',':')).replace('</script','<\\/script')
  open(f'dist/b/{slug}-{v}.js','w').write(out);chars|=set(S['chars']);print(v,len(out)//1024,'KB gz',len(gzip.compress(out.encode()))//1024,'keys',len(keys),'hc',hc)
with sync_playwright() as p:
  b=p.chromium.launch();c=b.new_context();rt(c,False);g=c.new_page();g.goto(SITE+slug+'/',timeout=90000);g.wait_for_timeout(5000)
  ch=g.evaluate("""()=>{const o=new Set;const w=document.createTreeWalker(document.body,4);let n;while(n=w.nextNode()){const e=n.parentElement;if(/SCRIPT|STYLE/.test(e.tagName))continue;if(/^"?Shippori/.test(getComputedStyle(e).fontFamily))for(const c of n.data)o.add(c)}return [...o].join('')}""")
ch=''.join(sorted(set(ch)|set('あ0123456789%.,〜～（）「」、。？！｜・ ×→＋－−／›'))) ;print('明朝の文字数',len(ch));open('ch.txt','w').write(ch)
for w,f in((500,'500Medium'),(700,'700Bold')):
  o=f'dist/b/{slug}-{w}.woff2';subprocess.run(['pyftsubset',f'node_modules/@expo-google-fonts/shippori-mincho-b1/{f}/ShipporiMinchoB1_{f}.ttf','--text-file=ch.txt','--flavor=woff2','--layout-features=*',f'--output-file={o}'],check=True);print(w,os.path.getsize(o)//1024,'KB')
ver=hashlib.md5(b''.join(open('dist/b/'+f,'rb').read() for f in sorted(os.listdir('dist/b')) if f.startswith(slug+'-'))).hexdigest()[:8]
lite=next(l for l in open(os.path.join(ROOT,'mz.js'),encoding='utf-8').read().split('\n')[:4] if 'wg-themelite' in l and 'function' in l)
M=json.load(open(os.path.join(ROOT,'b','manifest.json'))) if os.path.exists(os.path.join(ROOT,'b','manifest.json')) else {}
M[slug]={'v':ver,'sig':os.environ.get('BAKE_SIG',''),'hash':X['hash']}
json.dump(M,open('dist/b/manifest.json','w'),ensure_ascii=False,indent=1)
J=open('head.js').read().replace('__BASE__','https://shiromeganesan.github.io/wg-site-assets/').replace('__LIST__',json.dumps({k:v['v'] for k,v in M.items() if v['v']})).replace('https://cdn.peraichi.com/__LOGO__',re.search(r'https?:[^"\s]*wg_logo_official\.png',json.dumps(X['R']['c-sp'][0]['secs']['section-27']['h'],ensure_ascii=False).replace('\\',''))[0]).replace('__FUNC__',open('func.js').read())
open('dist/lite.js','w').write(lite+'\n'+J);print('lite.js',(len(lite)+len(J))//1024,'KB')
