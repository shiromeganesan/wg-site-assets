# 並列で検査した結果（res/<slug>/）を、最新の manifest と lite.js に1回でまとめて反映する
# res/<slug>/ok があれば差し替え、なければ今までの方式に戻す
import sys,re,glob,shutil
from common import *
from sig import VH
RES=os.path.join(HERE,'res');A=json.load(open(os.path.join(RES,'list.json')))
B=os.path.join(ROOT,'b');LOG=os.path.join(HERE,'log');os.makedirs(B,exist_ok=True);os.makedirs(LOG,exist_ok=True)
p=os.path.join(B,'manifest.json');M=json.load(open(p)) if os.path.exists(p) else {}
f=os.path.join(ROOT,'lite.js');s=open(f,encoding='utf-8').read() if os.path.exists(f) else None
good=[];bad=[];src=None
# 半分を超えて不合格のときは、記事ではなく検査側（途中で共通ファイルが変わった、など）を疑う。公開中の表示は変えず、次回やり直す（2026-12-23 32本が一度に今までの方式へ戻った）
_ng=[a['slug'] for a in A if not os.path.exists(os.path.join(RES,a['slug'],'ok'))]
if len(_ng)>=5 and len(_ng)*2>len(A):
  for k in _ng:
    r=os.path.join(RES,k,'result.txt')
    if os.path.exists(r):shutil.copy(r,os.path.join(LOG,k+'.txt'))
  m='bake: %d本中%d本が不合格のため反映を見送り（公開中の表示は変更なし、次回やり直し）'%(len(A),len(_ng))
  open(os.path.join(RES,'msg.txt'),'w').write(m);print(m);sys.exit(0)
for a in A:
  k=a['slug'];d=os.path.join(RES,k)
  if os.path.exists(d+'/result.txt'):shutil.copy(d+'/result.txt',os.path.join(LOG,k+'.txt'))
  if os.path.exists(d+'/ok'):
    m=json.load(open(d+'/b/manifest.json'))[k];assert m['v'] and m['sig']==a['sig'],k
    fs=[k+'-'+x for x in('c-sp.js','c-pc.js','w-sp.js','w-pc.js','500.woff2','700.woff2')]
    for x in fs:shutil.copy(os.path.join(d,'b',x),B)
    M[k]=m;good.append(k);src=src or d+'/lite.js'
  elif not os.path.exists(d+'/lite.js') and M.get(k,{}).get('v'):
    # GitHub側の都合（Mac環境が取れないなど）で保存データがそろわなかった：公開中の分をそのまま残し、次回やり直す
    print(k,'は保存データがそろわず、変更なし')
  else:
    # 保存データがそろわなかった（GitHub側の都合など）ときは ng を空にして、次回やり直す
    # 不合格でも、同じ内容なら3回までは自動でやり直す（sig.py。一覧・トップ・固定ページと同じ）
    o=M.get(k,{});g=a['sig'] if os.path.exists(d+'/lite.js') else ''
    M[k]={'v':'','sig':'','ng':g,'nv':VH,'n':o.get('n',1)+1 if g and o.get('ng')==g and o.get('nv')==VH else 1};bad.append(k)
if not good and not any(os.path.exists(os.path.join(RES,a['slug'],'lite.js')) for a in A):
  # GitHub側の都合で1本も保存できなかった：公開中の分はそのまま残し、次回やり直す
  open(os.path.join(RES,'msg.txt'),'w').write('bake: GitHub側の都合で保存できず（公開中の表示は変更なし）');print('変更なし');sys.exit(0)
if src:s=open(src,encoding='utf-8').read()
json.dump(M,open(p,'w'),ensure_ascii=False,indent=1)
if s:
  L=json.dumps({k:v['v'] for k,v in M.items() if v['v']})
  s,n=re.subn(r",LIST=\{[^}]*\};",lambda m:',LIST='+L+';',s,count=1);assert n==1;open(f,'w',encoding='utf-8').write(s)
msg='bake: 保存 %d本（%s）'%(len(good),'、'.join(good[:5])+('ほか' if len(good)>5 else ''))
if bad:msg+='／検査NG %d本は今までの方式（%s）'%(len(bad),'、'.join(bad))
open(os.path.join(RES,'msg.txt'),'w').write(msg);print(msg)
