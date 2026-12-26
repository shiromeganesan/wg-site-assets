# 検査の結果をページごとに反映する。4つの環境（Linux・Mac × Chromium・WebKit）すべてで合格したページだけを差し替え、不合格のページは今までの方式に戻す
# 途中で止まって結果がそろわないページは、今の表示のまま、次の回でやり直す
import os,sys,json,glob,shutil,re,hashlib,subprocess
H=os.path.dirname(os.path.abspath(__file__));R=os.path.dirname(H);os.chdir(H)
G=json.load(open('src/go.json'));P='state.json';M=json.load(open(P)) if os.path.exists(P) else {}
os.makedirs('log',exist_ok=True)
def out(m,c=0):open('msg.txt','w').write(m);print(m);sys.exit(c)
ld=hashlib.md5(b''.join(open(f,'rb').read() for f in ['head.js','page.py','theme.css','color-a.css','color-b.css','pages.json'])).hexdigest()[:10]
if open('src/ld').read()!=ld:out('page: 検査中に page/ が新しくなったため、この回は差し替えない（次の回で反映）')
OK=[];NG=[];RE=[]
for k in G:
  L={os.path.basename(os.path.dirname(f)):open(f).read() for f in glob.glob(f'logs/*/{k}.txt')}
  for f in glob.glob(f'log/{k}.*.txt'):os.remove(f)
  for n,t in L.items():open(f'log/{k}.{n}.txt','w').write(t)
  ng=any(re.search(r'^NG ',t,re.M) for t in L.values())
  full=all(any(o in n and n.endswith('-'+e) and '\n終了 0\n' in t for n,t in L.items()) for o in('Linux','macOS') for e in('chromium','webkit'))
  (NG if ng else OK if full else RE).append(k)
sg=lambda k:open(f'src/{k}/sig').read().strip()
live={k for k in M if k!='_ld' and M[k].get('v')}
# 読み込み役を直した回は、公開中のページの検査がそろうまで差し替えない
if M.get('_ld')!=ld and live&set(RE):out('page: 検査がそろわないページがあるため、この回は差し替えない（%s）'%'、'.join(RE))
for k in OK:
  for f in glob.glob(f'dist/b/p-{k}-*'):shutil.copy(f,R+'/b/')
  M[k]={'sig':sg(k),'v':open(f'dist/b/p-{k}.ver').read()}
for k in NG:o=M.get(k,{});M[k]={'ng':sg(k),'n':o.get('n',1)+1 if o.get('ng')==sg(k) else 1}
if OK or NG:M['_ld']=ld
json.dump(M,open(P,'w'),indent=1,sort_keys=True)
V={k:M[k]['v'] for k in M if k!='_ld' and M[k].get('v')}
sys.argv=['x','n'];import page
page.loader(V);shutil.copy('dist/lite-page.js',R+'/lite-page.js')
out('page: '+'／'.join(a+' '+'、'.join(b) for a,b in(('合格して差し替え',OK),('不合格のため今までの方式',NG),('検査がそろわず次回やり直し',RE)) if b))
