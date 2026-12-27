# マガジン一覧の「整形済み」を保存して、計算なし・ちらつきなしで表示する（記事の bake と同じ考え方）
# python3 list.py fetch | bake <c-sp,c-pc,w-sp,w-pc> | compile | verify <chromium,webkit> | sig
import re,json,hashlib,sys,os,time,glob,subprocess,urllib.request,statistics as ST
HERE=os.path.dirname(os.path.abspath(__file__));ROOT=os.path.dirname(HERE);sys.path.insert(0,os.path.join(ROOT,'bake'))
from common import HASH_BODY,plus
import press
os.chdir(HERE)
U='https://whiteglasses.co.jp/magazine/';BASE='https://shiromeganesan.github.io/wg-site-assets/';JS='application/javascript; charset=utf-8'
EX='https://script.google.com/macros/s/AKfycbxJ-M1UHx6c8-U_frrF1QSlRpjAQTDMum-gLg0IkxmoZqfrVbcU4ofavAh8AIb7qOD-cw/exec?a='
SK=('google-analytics','googletagmanager','clarity')
TAG='<script id="wg-listlite" src="'+BASE+'lite-list.js"></script>'
def get(u):
  for i in range(4):
    try:return urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/140 Safari/537.36'}),timeout=60).read().decode()
    except Exception as e:
      err=e;time.sleep(4)
  raise err
def sig(h,rank):
  t=re.sub(r'<script id="wg-listlite".*?</script>','',h,flags=re.S);t=re.sub(r'\?\d{9,}','',t);t=re.sub(r'<meta[^>]*csrf[^>]*>|(csrf|token)[^>]*>','',t)
  m=hashlib.md5(re.sub(r'\s+','',t).encode());m.update(json.dumps(rank['rank']).encode())
  for f in ['site-font.js']+sorted(x for x in os.listdir(ROOT) if x.startswith('rail.'))+['bake/common.py','list/list.py','list/head.js','list/theme.css']:m.update(open(os.path.join(ROOT,f),'rb').read())
  return m.hexdigest()[:12]
def fetch():
  os.makedirs('src',exist_ok=True);h=get(U);open('src/page.html','w').write(h)
  rk=json.loads(get(EX+'rank'));lk=json.loads(get(EX+'likeall'));assert rk.get('rank') and lk.get('d')
  json.dump(rk,open('src/rank.json','w'));json.dump(lk,open('src/like.json','w'));s=sig(h,rk);M=json.load(open('state.json')) if os.path.exists('state.json') else {}
  open('src/sig','w').write(s);print('go=%s'%(1 if '--force' in sys.argv or s!=M.get('sig') and (s!=M.get('ng') or M.get('n',1)<3) else 0))  # 不合格でも3回までは自動でやり直す（検査中にページが直されると、その回だけ落ちるため。2026-12-26）
FN=['wg-tagf','wg-featjs','wg-prclick','wg-allview','wg-rankjs','wg-railjs','wg-cardlike','wg-cv','wg-sitefont']
def page():return re.sub(r'<script id="wg-listlite".*?</script>','',open('src/page.html').read(),flags=re.S)
def off(c):c.route(lambda x:any(q in x for q in SK),lambda r:r.abort())
def pin(c):
  for f,ty in(('site-font.js',JS),('rail.js',JS),('rail.html','text/html; charset=utf-8')):
    def z(f=f,ty=ty):c.route(lambda x:'wg-site-assets/'+f in x,lambda r:r.fulfill(path=os.path.join(ROOT,f),headers={'access-control-allow-origin':'*','content-type':ty}))
    z()
J="""()=>{const D=document,c=D.body.cloneNode(true);c.querySelectorAll('script:not([type="application/ld+json"])').forEach(x=>x.remove());c.querySelectorAll('.wgmz p.mz-cd').forEach(e=>{const x=e.textContent.replace(/[\\u2060\\u200b]/g,'');if(/^\\s*\\d{4}\\//.test(x)&&!e.querySelector('a,img')){e.textContent=x.trim();e.classList.remove('mzph','mzbody')}});c.querySelectorAll('.mz-zk-p').forEach(e=>{e.innerHTML=e.innerHTML.replace(/主な(?:<wbr[^>]*>)?(\\d+)(?:<wbr[^>]*>)?職種/,'主な$1職種')});const secs={};[...c.children].forEach(s=>{if(/^section-/.test(s.id))secs[s.id]={a:[...s.attributes].filter(x=>x.name!='id').map(x=>[x.name,x.value]),h:s.innerHTML}});return {secs,st:[...D.head.querySelectorAll('style'),...[...D.body.children].filter(x=>x.tagName=='STYLE')].map(x=>[x.id,x.textContent]),html:D.documentElement.className,body:[...D.body.attributes].map(x=>[x.name,x.value])}}"""
CJ='''()=>{const o=new Set,w=document.createTreeWalker(document.body,4);let n;while(n=w.nextNode()){const e=n.parentElement;if(/SCRIPT|STYLE/.test(e.tagName))continue;if(/^"?Shippori/.test(getComputedStyle(e).fontFamily))for(const c of n.data)o.add(c)}return [...o]}'''
MG='''([S,F])=>{for(const k in S){const d=new DOMParser().parseFromString('<!doctype html><body><div id=x>'+S[k].h+'</div>','text/html').getElementById('x');d.querySelectorAll('[data-bk]').forEach(e=>{const f=F[e.getAttribute('data-bk')];e.removeAttribute('data-bk');if(!f)return;for(const a in f[0])e.setAttribute(a,f[0][a]);if(f[1]&&f[1][0])e.style.setProperty('font-size',f[1][0],f[1][1])});S[k].h=d.innerHTML}return S}'''
def sfont(g,H):
  src=re.search(r'<script id="wg-sitefont"[^>]*src="([^"]+)"',H)[1]
  g.evaluate("u=>new Promise(r=>{const s=document.createElement('script');s.src=u;s.onload=s.onerror=r;document.head.appendChild(s)})",src);g.wait_for_timeout(3500)
  return g.evaluate("()=>{const o={};document.querySelectorAll('[data-bk]').forEach(e=>{const a={};['data-wgfs','data-wgfsg','data-wg15','data-wg15g'].forEach(k=>{if(e.hasAttribute(k))a[k]=e.getAttribute(k)});if(Object.keys(a).length)o[e.getAttribute('data-bk')]=[a,(a['data-wgfs']||a['data-wg15'])?[e.style.getPropertyValue('font-size'),e.style.getPropertyPriority('font-size')]:null]});return o}")

LK="document.querySelectorAll('[id^=section-] a[href]').length"
def bake(vs):
  from playwright.sync_api import sync_playwright
  H=page();t=H;os.makedirs('out',exist_ok=True)
  for i in FN:t,n=re.subn(r'<script id="%s"[^>]*>.*?</script>'%i,'',t,flags=re.S);assert n,i
  with sync_playwright() as p:
    b=p.chromium.launch();c=b.new_context(java_script_enabled=False);g=c.new_page();g.route('**/*',lambda r:r.fulfill(body=H,content_type='text/html; charset=utf-8') if r.request.url==U else r.abort());g.goto(U)
    h=g.evaluate("()=>{const s8=document.getElementById('section-8');"+HASH_BODY+"}");src=set(map(tuple,g.evaluate("[...document.querySelectorAll('style')].map(x=>[x.id,x.textContent])")));b.close()
    for v in vs:
      n,k=v.split('-');b=getattr(p,'chromium' if n=='c' else 'webkit').launch();ref=None
      need=0  # ならし運転を兼ねて3回開き、メニューなどの項目が全部そろったときのリンクの数を数える。足りない回は保存しない（2026-12-25、メニューの3項目が入る前に写して不合格になったため）
      for _ in range(3):
        c=b.new_context(viewport={'width':390 if k=='sp' else 1280,'height':850});off(c);pin(c);g=c.new_page();g.route(lambda x:x==U,lambda r:r.fulfill(body=t,content_type='text/html; charset=utf-8'))
        try:g.goto(U,timeout=60000);g.wait_for_timeout(6000);need=max(need,g.evaluate(LK))
        except Exception:pass
        c.close()
      for w in((390,320,360,375,430,560) if k=='sp' else (1280,1180,1440)):
        for q in range(6):
          c=b.new_context(viewport={'width':w,'height':850},is_mobile=w<600,has_touch=w<600);off(c);pin(c)
          g=c.new_page();g.route(lambda x:x==U,lambda r:r.fulfill(body=t,content_type='text/html; charset=utf-8'))
          try:
            g.goto(U,timeout=60000);g.wait_for_timeout(5000);m=g.evaluate(LK)
            if m<need:raise Exception(f'項目がそろっていない {m}/{need}')
            break
          except Exception as e:
            print(v,w,q,str(e)[:80],flush=True);c.close()
            if q==5:raise
        g.evaluate('()=>{let i=0;document.querySelectorAll("[id^=section-] *").forEach(e=>e.setAttribute("data-bk",i++))}');S=g.evaluate(J)
        s8=re.sub(r' data-bk="\d+"','',S['secs']['section-8']['h'])
        if ref is None:
          ref=s8;ch=g.evaluate(CJ);S['secs']=g.evaluate(MG,[S['secs'],sfont(g,H)])
          css=[x for x in S['st'] if tuple(x) not in src and not re.match(r'^(wg-fhold|fpbf|wg-lh)',x[0])];hc=[x for x in S['html'].split() if x not in('wg-ready','wg-hold','wg-fhold','wg-rkc')]
          json.dump({'h':h,'css':'\n'.join(x[1] for x in css),'hc':hc,'body':S['body'],'secs':S['secs'],'ch':''.join(ch),'same':{}},open(f'out/{v}.json','w'),ensure_ascii=False)
        else:
          d=sum(x!=y for x,y in zip(re.split('(?=<)',ref),re.split('(?=<)',s8)));O=json.load(open(f'out/{v}.json'));O['same'][w]=ref==s8;json.dump(O,open(f'out/{v}.json','w'),ensure_ascii=False);print(v,w,'390/1280と同じ' if ref==s8 else f'違い {d}',flush=True)
        c.close()
      b.close();print('保存',v,os.path.getsize(f'out/{v}.json')//1024,'KB',h,flush=True)
def compile_():
  R={v:json.load(open(f'out/{v}.json')) for v in('c-sp','c-pc','w-sp','w-pc')};assert len({x['h'] for x in R.values()})==1
  rj=json.load(open('src/rank.json'));lk=json.load(open('src/like.json'))['d'];os.makedirs('dist/b',exist_ok=True)
  # 飾りの記号（メニューの×など）も書体に入れる
  CH=set('あ0123456789%.,〜～（）「」、。？！｜・ もっと見る残り本×→＋－／›無料約分')
  for v,x in R.items():
    CH|=set(x.pop('ch'));x.pop('same');x['rk']={'r':rj['rank'],'m':rj.get('map',{})};x['lk']={**{k:0 for k in re.findall(r'/magazine/([a-z0-9-]+)',open('src/page.html').read())},**{k:int(n or 0) for k,n in lk.items()}}  # まだ1件も押されていない新しい記事も「0」を最初から出す（あとから現れて動いていた。2026-12-26）
    open(f'dist/b/list-{v}.js','w').write('window.__wgBake='+json.dumps(x,ensure_ascii=False,separators=(',',':')).replace('</script','<\\/script'))
  open('ch.txt','w').write(''.join(sorted(CH)))
  T=os.environ.get('MINCHO','node_modules/@expo-google-fonts/shippori-mincho-b1')
  for w,f in((500,'500Medium'),(700,'700Bold')):
    subprocess.run(['pyftsubset',f'{T}/{f}/ShipporiMinchoB1_{f}.ttf','--text-file=ch.txt','--flavor=woff2','--layout-features=*',f'--output-file=dist/b/list-{w}.woff2'],check=True);print('書体',w,len(CH),'字',os.path.getsize(f'dist/b/list-{w}.woff2')//1024,'KB')
  ver=hashlib.md5(b''.join(open(f,'rb').read() for f in sorted(glob.glob('dist/b/list-*')))).hexdigest()[:8]
  j=open('head.js').read().replace('__BASE__',BASE).replace('__VER__',ver).replace('https://cdn.peraichi.com/__LOGO__',re.search(r'https?:[^"\s]*wg_logo_official\.png',R['c-sp']['secs']['section-27']['h'])[0]).replace('__CSS__',json.dumps(open('theme.css').read(),ensure_ascii=False).replace('</','<\\/')).replace('__HASH__',HASH_BODY.replace('s8','D.getElementById("section-8")',0))
  open('dist/lite-list.js','w').write(j);print('lite-list.js',len(j)//1024,'KB',ver)
F="""(()=>{let H=document.documentElement;window.__f=[];window.__n=0;let last=null,t0=0;
const vis=()=>!(H.hasAttribute('data-wgfhold')||H.classList.contains('wg-fhold')||H.hasAttribute('data-wglh')||H.classList.contains('wg-hold'));
const snap=()=>{const o={};let i=0;for(const e of document.querySelectorAll('body *')){if(/^(SCRIPT|STYLE|LINK|NOSCRIPT|BR|WBR|IFRAME)$/.test(e.tagName)||e.closest('svg,#mz-bar,#mz-rail,#mz-sbar,#mz-toast'))continue;const r=e.getBoundingClientRect();if(!r.width||r.top>innerHeight*3)continue;if(e.children.length&&!e.firstChild.data)continue;const s=getComputedStyle(e);let v=[r.left,r.top+scrollY,r.width,r.height].map(Math.round).join()+'|'+s.color+s.fontWeight+s.fontFamily.slice(0,20)+s.opacity+s.visibility+s.letterSpacing+s.fontSize;if(e.classList.contains('mz-lc'))v='n'+(e.textContent?1:0);o[e.tagName+'.'+(e.getAttribute('class')||'').slice(0,24)+'|'+e.textContent.trim().slice(0,14)+'#'+(i++)]=v}return o};
const go=()=>{H=document.documentElement;if(H&&document.body&&vis()&&document.readyState!='loading'){if(!t0)t0=performance.now();const n=snap();if(last){const d=[];for(const k in n)if(k in last){if(last[k]!==n[k])d.push([k,last[k],n[k]])}else d.push([k,'','new']);if(d.length)__f.push([Math.round(performance.now()-t0),d.length,d.slice(0,3)])}last=n;window.__n++}requestAnimationFrame(go)};requestAnimationFrame(go)})()"""
I="""(()=>{const go=()=>{const d=document.documentElement;if(!d)return setTimeout(go,0);let h=0;const on=()=>d.hasAttribute('data-wgfhold')||d.classList.contains('wg-fhold')||d.hasAttribute('data-wglh')||d.classList.contains('wg-hold');new MutationObserver(()=>{if(on())h=1;else if(h&&!window.__v)window.__v=performance.now()}).observe(d,{attributes:true})};go()})()"""
JV="""()=>{const o=[];const c={};for(const e of document.querySelectorAll('body *')){if(/^(SCRIPT|STYLE|LINK|NOSCRIPT|WBR|BR|IFRAME|MZ-K)$/.test(e.tagName)||e.closest('svg'))continue;if(e.tagName=='SPAN'&&!/mz-|ig-|wg-/.test(e.className)&&e.closest('p,a,h1,h2,h3,h4,li'))continue;const t=e.textContent.replace(/[\\s\\u200b\\u2060]/g,'').slice(0,40);const k0=e.tagName+'|'+(e.id||'')+'|'+[...e.classList].filter(x=>/^mz-/.test(x)).slice(0,2).join('.')+'|'+t;c[k0]=(c[k0]||0)+1;const r=e.getBoundingClientRect(),s=getComputedStyle(e);o.push([k0+'#'+c[k0],Math.round(r.left),Math.round(r.top+scrollY),Math.round(r.width),Math.round(r.height),[s.color,s.fontSize,s.fontWeight,s.fontFamily.slice(0,22),s.lineHeight,s.letterSpacing,s.backgroundColor,s.display].join('|')])}return [o,document.documentElement.scrollHeight,document.documentElement.scrollWidth-innerWidth]}"""
NG=[]
def ok(c,m):
  print(('OK ' if c else 'NG ')+m,flush=True)
  if not c:NG.append(m)
def seed():
  r=json.load(open('src/rank.json'));return "try{localStorage.setItem('wgRank2',JSON.stringify({r:%s,m:%s,t:Date.now()}));localStorage.setItem('wgCardLike2',JSON.stringify({t:Date.now(),d:%s}))}catch(e){}"%(json.dumps(r['rank']),json.dumps(r.get('map',{})),json.dumps({**{k:0 for k in re.findall(r'/magazine/([a-z0-9-]+)',open('src/page.html').read())},**{k:int(v or 0) for k,v in json.load(open('src/like.json'))['d'].items()}}))
def ctx(b,w,L,slow=False,init=None,sd=True):
  c=b.new_context(viewport={'width':w,'height':850},is_mobile=w<600,has_touch=w<600)
  if sd:c.add_init_script(seed())
  if init:c.add_init_script(init)
  off(c);pin(c);H=page();n=H.replace('<script id="wg-kin">',TAG+'<script id="wg-kin">',1);assert n!=H;t=n if L else H
  c.route(lambda x:x.split('#')[0].split('?')[0]==U,lambda r:r.fulfill(body=t,content_type='text/html; charset=utf-8'))
  c.route(lambda x:'wg-site-assets/lite-list.js' in x,lambda r:r.fulfill(path='dist/lite-list.js',content_type=JS))
  def h(r):
    f='dist/b/'+r.request.url.split('/b/')[1].split('?')[0]
    if slow and 'woff2' in f:time.sleep(1.2)
    r.fulfill(path=f,headers={'access-control-allow-origin':'*','content-type':'font/woff2' if 'woff2' in f else JS})
  c.route(lambda x:'wg-site-assets/b/list-' in x,h)
  return c
def go(g,u=U,**k):
  for i in range(3):
    try:g.goto(u,timeout=60000,**k);return
    except Exception:
      if i==2:raise
# 縮む動きの途中を測らないよう、高さが0.6秒続けて同じになるまで待つ（最長6秒）
def settle(g,i):
  h=None;n=0
  for _ in range(30):
    v=g.evaluate("i=>Math.round(document.getElementById(i).getBoundingClientRect().height)",i);n=n+1 if v==h else 0;h=v
    if n>=3:break
    g.wait_for_timeout(200)
  return h
def film(b,e,w,slow,sd):
  c=ctx(b,w,1,slow,F,sd);g=c.new_page();er=[];g.on('pageerror',lambda x:er.append(str(x)[:80]));go(g,wait_until='domcontentloaded');g.wait_for_timeout(9000 if slow else 7000)
  n,f,l=g.evaluate('__n'),g.evaluate('__f'),g.evaluate('window.__wgLiteList||0');g.evaluate("document.querySelector('h1').style.setProperty('letter-spacing','2px','important')");g.wait_for_timeout(700);d=g.evaluate('__f.length')-len(f);c.close()
  # 件数が保存後に増えた分は、数字だけがその場で変わる（位置は動かない）。それ以外の変化は不合格
  f=[x for x in f if not all('mz-cl-n' in y[0] and y[2]=='new' for y in x[2]) or x[1]>2]
  ok(l==1 and n>30 and d>0 and not f and not er,f'ちらつき {e} {w} {"書体遅れ" if slow else ""} {"" if sd else "初めての人"} 保存方式={l} コマ={n} 検知={d} 変化={json.dumps(f[:2],ensure_ascii=False)[:400]} エラー={er}')
OPS={'開いた直後':None,'もっと見る':"()=>{const b=[...document.querySelectorAll('button')].find(b=>/もっと見る/.test(b.textContent)&&b.offsetHeight);if(b)b.click();return !!b}",'メニュー':"()=>{const b=document.querySelector('.btn_navigationToggle');if(b&&b.offsetHeight)b.click();return [...document.querySelectorAll('.m_navigationMenu a')].filter(a=>a.getBoundingClientRect().height>0).length}"}
OPS.update({'テーマ%d'%i:"()=>{const b=[...document.querySelectorAll('.mz-topics [role=button]')].filter(x=>x.offsetHeight)[%d];if(b)b.click();return b&&b.textContent}"%i for i in(1,2,3,4)})
def look(b,e,w,op,u=U):
  for q in range(3):  # 通信の失敗（外の数の取得など）が混じった回は、両方とも測り直す。3回とも残れば不合格のまま
    X=[]
    for L in(0,1):
      c=ctx(b,w,L);g=c.new_page();er=[];g.on('pageerror',lambda x:er.append(str(x)[:80]));go(g,u);g.wait_for_timeout(4000)
      g.add_style_tag(content='.mz-card{content-visibility:visible!important}*{animation:none!important;transition:none!important}');r=g.evaluate(OPS[op]) if OPS.get(op) else ''
      y=g.evaluate('scrollY') if u!=U else 0
      g.evaluate("async()=>{for(let y=0;y<document.documentElement.scrollHeight;y+=700){scrollTo(0,y);await new Promise(r=>setTimeout(r,120))}scrollTo(0,0)}");g.wait_for_timeout(900);X.append((g.evaluate(JV),r,er,y,g.evaluate('window.__wgLiteList||0')));c.close()
    if not any('Load failed' in y or 'Failed to fetch' in y for x in X for y in x[2]):break
  A,B=X;a={x[0]:x[1:] for x in A[0][0]};q={x[0]:x[1:] for x in B[0][0]};see=lambda t:t[2]*t[3]>0
  # 日付の文字の大きさは、今までの方式では開くたびに12pxと13pxが入れ替わることがあるため、カードの日付は位置と大きさ（2pxまで）で比べる
  def dif(k):
    x,y=a[k],q[k]
    if not see(x) and not see(y):return False
    if any(abs(x[i]-y[i])>2 for i in(0,2,3)) or abs(x[1]-y[1])>8:return True
    return x[4]!=y[4] and '|mz-cd' not in k and '|mz-cl' not in k
  ch=[k for k in a if k in q and dif(k)];mi=[k for k in a if k not in q and see(a[k]) and not k.startswith('SPAN|||')]
  ok(B[4]==1 and not ch and not mi and abs(A[0][1]-B[0][1])<=8 and B[0][2]<=0 and A[1]==B[1] and A[2]==B[2] and abs(A[3]-B[3])<=8,f'見た目 {e} {w} {op}{u[len(U):]} 高さ {A[0][1]}/{B[0][1]} はみ出し {B[0][2]} 比較 {len(a)} 違い {len(ch)} 消えた {mi[:2]} 結果 {A[1]}/{B[1]} 位置 {A[3]}/{B[3]} エラー {B[2]}')
  for k in ch[:5]:print('     ',k[:70],a[k],q[k])
def func(b,e,w):
  R=[]
  for L in(0,1):
    c=ctx(b,w,L,init="window.__g=[];window.gtag=function(){try{if(arguments[0]=='event')__g.push(arguments[1])}catch(e){}};window.dataLayer=window.dataLayer||[];const _p=dataLayer.push;dataLayer.push=function(a){try{if(a&&a[0]=='event')__g.push(a[1])}catch(e){}return _p.apply(this,arguments)}");n=[]
    def ex(r):
      u=r.request.url
      if 'likeup' in u or 'likedown' in u:n.append('up' if 'likeup' in u else 'down');r.fulfill(body='{"n":17}',headers={'access-control-allow-origin':'*'})
      else:r.continue_()
    c.route(lambda x:'script.google.com' in x,ex);g=c.new_page();go(g);g.wait_for_timeout(4000);o={};o['言語']=g.evaluate('document.documentElement.lang')
    if w>=769:g.evaluate('scrollTo(0,1500)');g.wait_for_timeout(900);o['下に進んだときのヘッダーの高さ']=settle(g,'section-27');g.evaluate('scrollTo(0,0)');g.wait_for_timeout(700)
    if w<600:o['メニューの＋']=plus(g);ok(o['メニューの＋'] and o['メニューの＋']==[True,False]*(len(o['メニューの＋'])//2),f'メニューの＋ {e} {w} {"保存" if L else "今"} {o["メニューの＋"]}');g.evaluate('window.__g=[]')
    q="(()=>{const e=document.querySelectorAll('.mz-cl');return [e.length,e[1].classList.contains('on'),e[1].textContent.trim(),e[1].getAttribute('aria-pressed')]})()"
    # 押したあと、件数の応答（検査では17で固定）が画面に出るまで待って読む（最長6秒。遅い検査機で、応答の前の数を読んで不合格になったため。2026-12-27）。出なければそのまま比べるので、反映されない不具合は不合格になる
    def lk():
      g.wait_for_timeout(700)
      for _ in range(53):
        if g.evaluate(q)[2]=='17':break
        g.wait_for_timeout(100)
    o['いいね前']=g.evaluate(q);g.evaluate("document.querySelectorAll('.mz-cl')[1].click()");lk();o['いいね']=[g.evaluate(q),n[:],g.url]
    g.evaluate("document.querySelectorAll('.mz-cl')[1].click()");lk();o['いいね取消']=[g.evaluate(q),n[:]]
    o['カード']=g.evaluate("[...document.querySelectorAll('a.mz-card')].map(a=>a.getAttribute('href')).join()");o['順位']=g.evaluate("[...document.querySelectorAll('.mz-pick a')].map(a=>a.getAttribute('href')+a.textContent.replace(/[\\s\\u2060]/g,'')).join()")
    o['構造化データ']=g.evaluate("[...document.querySelectorAll('script[type=\"application/ld+json\"]')].map(s=>s.textContent.length).join()")
    o['リンク全部']=g.evaluate("(()=>{const l=[...document.querySelectorAll('[id^=section-] a')].map(a=>a.getAttribute('href')+(a.target||''));return l.length+' '+l.join().split('').reduce((h,c)=>(h*33+c.charCodeAt(0))>>>0,5381)})()")
    g.evaluate("(()=>{const b=[...document.querySelectorAll('button')].find(b=>/もっと見る/.test(b.textContent)&&b.offsetHeight);if(b)b.click();const t=[...document.querySelectorAll('.mz-topics [role=button]')].filter(x=>x.offsetHeight);t[1].click();t[2].click();const d=document.querySelector('.mz-zk summary,.mz-zk [role=button]');if(d)d.click()})()");g.wait_for_timeout(500);o['計測']=sorted(set(g.evaluate('__g')))
    g.evaluate("(()=>{const t=[...document.querySelectorAll('.mz-topics [role=button]')].filter(x=>x.offsetHeight);t[0].click()})()");g.evaluate("scrollTo(0,1800)");g.wait_for_timeout(500)
    a=g.evaluate("(()=>{const a=[...document.querySelectorAll('a.mz-card')].filter(a=>a.getBoundingClientRect().top>100&&a.offsetHeight)[0];return a.href})()");g.route(lambda x:x==a,lambda r:r.fulfill(body='<title>x</title>x',content_type='text/html'));g.evaluate("(()=>{[...document.querySelectorAll('a.mz-card')].filter(a=>a.getBoundingClientRect().top>100&&a.offsetHeight)[0].click()})()");g.wait_for_url(a);g.wait_for_timeout(300);g.go_back();g.wait_for_timeout(4000);o['戻ったときの位置']=round(g.evaluate('scrollY')/40)
    c.close();R.append(o)
  for k in R[0]:ok(R[0][k]==R[1][k],f'機能 {e} {w} {k} 今={str(R[0][k])[:160]} 保存={str(R[1][k])[:160]}')
# 押せる部品を全部押して、今までの方式と同じ反応か（bake/press.py。2026-12-25 白メガネ社長の指示）
def pushes(b,e,w):
  def once(L):
    c=ctx(b,w,L);press.guard(c);g=c.new_page();er=[];g.on('pageerror',lambda x:er.append(str(x)[:90]));go(g);g.wait_for_timeout(5500);r=press.run(g,w<600);c.close();return r,er
  D,er,n,m,v,kb=press.check(once)
  ok(not D and not er and n>50 and m>5,f'押せるか {e} {w} 部品 {n} 押した {m} 変化あり {v} かぶり {kb[:4]} 違い {json.dumps(D[:5],ensure_ascii=False)[:900]} エラー {er}')
def speed(b,w,th,lim):
  R={0:[],1:[]}
  for i in range(7):
    for L in(0,1):
      c=ctx(b,w,L,init=I,sd=False);g=c.new_page();d=c.new_cdp_session(g);d.send('Emulation.setCPUThrottlingRate',{'rate':th});go(g);g.wait_for_timeout(3000);R[L].append(g.evaluate("(window.__v||99999)-performance.getEntriesByType('navigation')[0].responseEnd"));c.close()
  o,n=ST.median(R[0]),ST.median(R[1]);ok(n<=lim and n<o,f'速さ {w} 今 {o:.0f}ms 保存 {n:.0f}ms（上限 {lim}ms）')
def verify(es,sp=True):
  from playwright.sync_api import sync_playwright
  with sync_playwright() as p:
    for e in es:
      b=getattr(p,e).launch()
      for w in(390,1280):
        for sl,sd in((0,1),(1,1),(0,0)):film(b,e,w,sl,sd)
        func(b,e,w);pushes(b,e,w)
        for op in OPS:look(b,e,w,op)
        for u in('#all','#career','#job-mkt'):look(b,e,w,'',U+u)
      for w in(320,360,375,430,560,1180,1440):look(b,e,w,'開いた直後')
      if e=='chromium' and sp:speed(b,390,2,2500 if os.environ.get('CI') else 2000);speed(b,1280,1,2000)
      b.close()
  print('不合格',len(NG));sys.exit(1 if NG else 0)
if __name__=='__main__':
  a=sys.argv[1]
  if a=='fetch':fetch()
  if a=='bake':bake(sys.argv[2].split(','))
  if a=='compile':compile_()
  if a=='verify':verify(sys.argv[2].split(','),'--nospeed' not in sys.argv)
