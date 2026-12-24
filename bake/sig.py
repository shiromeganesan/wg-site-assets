# 記事と共通ファイルの「指紋」を作り、前回と違う記事だけを返す
import hashlib,re,sys,glob,time
from common import *
import urllib.request
def get(u):
  return urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/140 Safari/537.36'}),timeout=60).read().decode()
VH=hashlib.md5(b''.join(open(os.path.join(HERE,x),'rb').read() for x in('verify.py','press.py'))).hexdigest()[:8]
def sig(slug):
  t=get(SITE+slug+'/');b=t[t.index('id="section-27"'):];b=re.sub(r'\?\d{9,}','',b);b=re.sub(r'(csrf|token)[^>]*>','',b)
  h=hashlib.md5(re.sub(r'\s+','',b).encode())  # 空白だけの差（headの保存し直しなど）は無視する
  for f in ['mz.js','mz.css']+sorted(x for x in os.listdir(ROOT) if x.startswith('rail.'))+['bake/'+x for x in ('bake.py','compile.py','extract.py','head.js','common.py')]:h.update(open(os.path.join(ROOT,f),'rb').read())
  return h.hexdigest()[:12]
if __name__=='__main__' and '--mac' in sys.argv:  # Mac環境は台数が少ないので、数本ずつまとめる
  OS=['macos-15-intel','macos-latest']  # 片方が混んで取れないときは、もう片方（mac2）でやり直す
  L=json.loads(sys.stdin.read());n=min(5,-(-len(L)//4))
  print(json.dumps([{'i':i,'s':' '.join(x['slug'] for x in L[i::n]),'os':OS[i%2],'alt':OS[1-i%2]} for i in range(n)]));sys.exit()
if __name__=='__main__':
  p=os.path.join(ROOT,'b','manifest.json');M=json.load(open(p)) if os.path.exists(p) else {}
  o=[]
  for s in json.load(open(os.path.join(HERE,'slugs.json'))):
    for k in range(3):
      try:g=sig(s);break
      except Exception as e:g=None;print(s,str(e)[:80],file=sys.stderr);time.sleep(3)
    if not g:continue  # 読めなかった記事は次回
    m=M.get(s,{})
    if '--force' in sys.argv or not(g==m.get('sig') or g==m.get('ng') and m.get('nv')==VH):  # 検査が新しくなったら、不合格だった記事だけ検査し直すo.append({'slug':s,'sig':g})
  print(json.dumps(o))
