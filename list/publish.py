# 検査の結果を反映する。合格なら差し替え、不合格なら今までの方式（lite-list.js の版を空にする）
import os,sys,json,glob,shutil,re
H=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(H);ok=sys.argv[1]=='true';s=open(H+'/src/sig').read().strip()
os.makedirs(H+'/log',exist_ok=True)
L=glob.glob(H+'/logs/*/result.txt')
for f in L:shutil.copy(f,H+'/log/'+os.path.basename(os.path.dirname(f))+'.txt')
P=H+'/state.json';M=json.load(open(P)) if os.path.exists(P) else {}
ng=[f for f in L if re.search(r'^NG ',open(f).read(),re.M)]
if ok:
  for f in glob.glob(H+'/dist/b/list-*'):shutil.copy(f,R+'/b/')
  shutil.copy(H+'/dist/lite-list.js',R+'/lite-list.js');M={'sig':s};m='list: 一覧を保存し直し（検査すべてOK）'
elif not ng:m='list: GitHub側の都合で検査できず（公開中の表示は変更なし、次回やり直し）'
else:
  f=R+'/lite-list.js'
  if os.path.exists(f):t=open(f).read();open(f,'w').write(re.sub(r"v='[0-9a-f]*';",lambda x:"v='';",t,count=1))
  M={'ng':s};m='list: 検査NGのため、一覧は今までの方式（%s）'%'、'.join(os.path.basename(os.path.dirname(x)) for x in ng)
json.dump(M,open(P,'w'));open(H+'/msg.txt','w').write(m);print(m)
