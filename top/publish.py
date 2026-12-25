# 検査の結果を反映する。合格なら差し替え、不合格なら今までの方式（lite-top.js の版を空にする）
import os,sys,json,glob,shutil,re
H=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(H);ok=sys.argv[1]=='true';s=open(H+'/src/sig').read().strip()
shutil.rmtree(H+'/log',ignore_errors=True);os.makedirs(H+'/log',exist_ok=True)
L=glob.glob(H+'/logs/*/result.txt')
for f in L:shutil.copy(f,H+'/log/'+os.path.basename(os.path.dirname(f))+'.txt')
P=H+'/state.json';M=json.load(open(P)) if os.path.exists(P) else {}
ng=[f for f in L if re.search(r'^NG ',open(f).read(),re.M)]
# ちらつきが1件でも見つかった環境があれば、ほかのMacでの測り直しに合格していても公開しない（2026-12-24）
if any(re.search(r'^NG ちらつき.*変化=\[\[',open(f).read(),re.M) for f in L):ok=False
# 検査している間に top/head.js が直されていたら、古い版で上書きしない（2026-12-24）
if ok:
  d=open(H+'/dist/lite-top.js').read();old=[x for x in re.split(r'__[A-Z]+__',open(H+'/head.js').read()) if x.strip() not in d]
  if old:m='top: top/head.js が検査中に新しくなったため、この回は差し替えない（次の回で反映）';open(H+'/msg.txt','w').write(m);print(m);sys.exit(0)
if ok:
  for f in glob.glob(H+'/dist/b/top-*'):shutil.copy(f,R+'/b/')
  shutil.copy(H+'/dist/lite-top.js',R+'/lite-top.js');M={'sig':s};m='top: トップを保存し直し（検査すべてOK）'
elif not ng:m='top: GitHub側の都合で検査できず（公開中の表示は変更なし、次回やり直し）'
else:
  f=R+'/lite-top.js'
  if os.path.exists(f):t=open(f).read();open(f,'w').write(re.sub(r"v='[0-9a-f]*';",lambda x:"v='';",t,count=1))
  M={'ng':s,'n':M.get('n',1)+1 if M.get('ng')==s else 1};m='top: 検査NGのため、トップは今までの方式（%s）'%'、'.join(os.path.basename(os.path.dirname(x)) for x in ng)
json.dump(M,open(P,'w'));open(H+'/msg.txt','w').write(m);print(m)
