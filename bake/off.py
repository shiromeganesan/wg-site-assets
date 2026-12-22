# 検査に落ちた記事を、今までの方式に戻す（同じ内容では作り直さない）
import sys,re
from common import *
slug,g=sys.argv[1:3];g=g if os.path.exists(os.path.join(HERE,'dist','lite.js')) else ''  # 保存データがそろわなかった（GitHub側の都合など）ときは、次回やり直す
p=os.path.join(ROOT,'b','manifest.json')
os.makedirs(os.path.dirname(p),exist_ok=True);M=json.load(open(p)) if os.path.exists(p) else {}
if 1:
  M[slug]={'v':'','sig':'','ng':g};json.dump(M,open(p,'w'),ensure_ascii=False,indent=1)
  f=os.path.join(ROOT,'lite.js')
  if not os.path.exists(f):sys.exit(0)
  s=open(f,encoding='utf-8').read();L=json.dumps({k:v['v'] for k,v in M.items() if v['v']})
  s,n=re.subn(r",LIST=\{[^}]*\};",lambda m:',LIST='+L+';',s,count=1);assert n==1;open(f,'w',encoding='utf-8').write(s)
