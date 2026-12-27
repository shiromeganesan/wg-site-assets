# 固定ページの「整形済み」を保存して、計算なし・ちらつきなしで表示する（top/ と同じ考え方。12/25 白メガネ社長の承認）
# PAGE=<slug> python3 page.py fetch | bake <c-sp,c-pc,w-sp,w-pc> | compile | verify <chromium,webkit>
# PAGE を付けないと、対象の全ページ（src/go.json）を順番に処理する。python3 page.py loader で lite-page.js を作る
import re,json,hashlib,sys,os,time,glob,subprocess,urllib.request,statistics as ST
HERE=os.path.dirname(os.path.abspath(__file__));ROOT=os.path.dirname(HERE);sys.path.insert(0,os.path.join(ROOT,'bake'))
from common import plus
import press
# 照合：本文の文字とリンク（スクリプト・スタイルを除く）
HB="let h=5381;const S=[...document.body.children].filter(x=>/^section-/.test(x.id));for(const s of S){const w=document.createTreeWalker(s,5);let n;while(n=w.nextNode()){let t='';if(n.nodeType==3){if(/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName))continue;t=n.data.replace(/\\s+/g,'')}else if(n.nodeName=='A')t=n.getAttribute('href')||'';else if(n.nodeName=='IMG')t=(n.getAttribute('data-src')||n.getAttribute('src')||'').slice(-60);for(let i=0;i<t.length;i++)h=(h*33+t.charCodeAt(i))>>>0}}return h.toString(36)"
os.chdir(HERE)
CF=json.load(open('pages.json'));P=os.environ.get('PAGE','');C0=CF.get(P,{})
U='https://whiteglasses.co.jp/'+C0.get('u','');OFF=re.search(r'OFF=/(.*?)/,FN',open('head.js').read())[1];SRC=f'src/{P}/';OUT=f'out/{P}/'
BASE='https://shiromeganesan.github.io/wg-site-assets/';JS='application/javascript; charset=utf-8'
EX='https://script.google.com/macros/s/AKfycbxJ-M1UHx6c8-U_frrF1QSlRpjAQTDMum-gLg0IkxmoZqfrVbcU4ofavAh8AIb7qOD-cw/exec?a='
SK=('google-analytics','googletagmanager','clarity')
TAG='<script id="wg-pagelite" src="'+BASE+'lite-page.js"></script>'
# 整形スクリプトの最初の1本の前に入れる（ペライチの head でも同じ位置）
def put(h):
  m=next(x for x in re.finditer(r'<script[^>]*\bid="([^"]+)"',h) if re.search(OFF,x[1]));return h[:m.start()]+TAG+h[m.start():]
def get(u):
  for i in range(4):
    try:return urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/140 Safari/537.36'}),timeout=60).read().decode()
    except Exception as e:
      err=e;time.sleep(4)
  raise err
def sig(h):
  t=re.sub(r'<script id="wg-pagelite".*?</script>','',h,flags=re.S);t=re.sub(r'\?\d{9,}','',t);t=re.sub(r'<meta[^>]*csrf[^>]*>|(csrf|token)[^>]*>','',t)
  t=re.sub(r'<body[^>]*>',lambda m:re.sub(r'padding-top: ?\d+px;?|\bclass="[^"]*"','',m[0]),t)  # ペライチが返すたびに並びや値が変わるだけの所は見ない
  m=hashlib.md5(re.sub(r'\s+','',t).encode());pass
  for f in ['site-font.js']+['bake/common.py','bake/press.py','page/page.py','page/head.js','page/theme.css','page/color-%s.css'%C0['t']]+C0.get('dep',[]):m.update(open(os.path.join(ROOT,f),'rb').read())
  return m.hexdigest()[:12]
def fetch():
  os.makedirs(SRC,exist_ok=True);h=get(U);open(SRC+'page.html','w').write(h)
  s=sig(h);M=json.load(open('state.json')) if os.path.exists('state.json') else {}
  M=M.get(P,{});open(SRC+'sig','w').write(s);return '--force' in sys.argv or s!=M.get('sig') and (s!=M.get('ng') or M.get('n',1)<3)  # 不合格でも3回までは自動でやり直す
FN=['wg-sitefont']
def page():return re.sub(r'<script id="wg-pagelite".*?</script>','',open(SRC+'page.html').read(),flags=re.S)
def off(c):c.route(lambda x:any(q in x for q in SK),lambda r:r.abort())
def pin(c):
  for f,ty in(('site-font.js',JS),('forms/csform.js',JS),('forms/cxpage.js',JS),('ig-site/cx_dm.html','text/html; charset=utf-8')):
    def z(f=f,ty=ty):c.route(lambda x:'wg-site-assets/'+f in x,lambda r:r.fulfill(path=os.path.join(ROOT,f),headers={'access-control-allow-origin':'*','content-type':ty}))
    z()
J="""()=>{const D=document,c=D.body.cloneNode(true);/* 申し込みフォームは、開くたびに組み立てて動きを付ける。改行・書体などの見た目だけを別に保存して、あとから写す */const fm=[];c.querySelectorAll('#wgent-slot,#wgbiz-slot,#wgcs-slot,#wgrec-slot').forEach(e=>{e.querySelectorAll('.g-recaptcha').forEach(x=>{x.innerHTML=''});if(e.children.length)fm.push([e.id,e.innerHTML.replace(/ data-bk="\\d+"/g,''),e.className,e.getAttribute('style')||'']);e.innerHTML='';[...e.attributes].forEach(a=>{if(/^data-/.test(a.name)&&a.name!='data-bk')e.removeAttribute(a.name)})});c.querySelectorAll('script:not([type="application/ld+json"])').forEach(x=>x.remove());[...c.querySelectorAll('*')].forEach(e=>{/* スクロールで出る演出の印は、開くたびにペライチが付けるので保存しない */['data-aos','data-aos-duration','data-aos-easing','data-aos-delay'].forEach(k=>e.removeAttribute(k));if(/aos-/.test(e.className)&&e.classList){e.classList.remove('aos-init','aos-animate')}});c.querySelectorAll('.wgelp-fab').forEach(e=>e.remove());/* フォームが自分で足すボタン */c.querySelectorAll('svg wbr').forEach(e=>e.remove());/* 図（SVG）の中の改行の目印は、読み直すと後ろの文字を飲み込んで消してしまう */const sl=[];[...c.querySelectorAll('p p,p div,p ul,p ol,p table,p section,p h2,p h3,p dl,a a')].reverse().forEach(e=>{const k=D.createElement('i');k.setAttribute('data-wgslot',sl.length);sl.push(e.outerHTML);e.replaceWith(k)});const secs=[...c.children].filter(s=>!/^(STYLE|SCRIPT|LINK|NOSCRIPT|IFRAME)$/.test(s.tagName)).map(s=>({t:s.tagName,i:s.id,a:[...s.attributes].filter(x=>x.name!='id'&&x.name!='data-bk').map(x=>[x.name,x.value]),h:s.innerHTML}));return {fm,sl,rt:secs.filter(s=>{const q=D.createElement('div');q.innerHTML=s.h;return q.innerHTML!==s.h}).map(s=>s.i),secs,st:[...D.head.querySelectorAll('style'),...[...D.body.children].filter(x=>x.tagName=='STYLE')].map(x=>[x.id,x.textContent]),html:D.documentElement.className,body:[...D.body.attributes].map(x=>[x.name,x.value])}}"""
CJ='''()=>{const o=new Set,w=document.createTreeWalker(document.body,4);let n;while(n=w.nextNode()){const e=n.parentElement;if(/SCRIPT|STYLE/.test(e.tagName))continue;if(/^"?Shippori/.test(getComputedStyle(e).fontFamily))for(const c of n.data)o.add(c)}return [...o]}'''
MG='''([S,F])=>{for(const k in S){const d=new DOMParser().parseFromString('<!doctype html><body><div id=x>'+S[k].h+'</div>','text/html').getElementById('x');d.querySelectorAll('[data-bk]').forEach(e=>{const f=F[e.getAttribute('data-bk')];e.removeAttribute('data-bk');if(!f)return;for(const a in f[0])e.setAttribute(a,f[0][a]);if(f[1]&&f[1][0])e.style.setProperty('font-size',f[1][0],f[1][1])});S[k].h=d.innerHTML}return S}'''
def sfont(g,H):
  src=re.search(r'<script id="wg-sitefont"[^>]*src="([^"]+)"',H)[1]
  g.evaluate("u=>new Promise(r=>{const s=document.createElement('script');s.src=u;s.onload=s.onerror=r;document.head.appendChild(s)})",src);g.wait_for_timeout(3500)
  return g.evaluate("()=>{const o={};document.querySelectorAll('[data-bk]').forEach(e=>{const a={};['data-wgfs','data-wgfsg','data-wg15','data-wg15g'].forEach(k=>{if(e.hasAttribute(k))a[k]=e.getAttribute(k)});if(Object.keys(a).length)o[e.getAttribute('data-bk')]=[a,(a['data-wgfs']||a['data-wg15'])?[e.style.getPropertyValue('font-size'),e.style.getPropertyPriority('font-size')]:null]});return o}")

def bake(vs):
  from playwright.sync_api import sync_playwright
  H=page();t=H;os.makedirs(OUT,exist_ok=True)
  for i in []:t,n=re.subn(r'<script id="%s"[^>]*>.*?</script>'%i,'',t,flags=re.S);assert n,i
  with sync_playwright() as p:
    b=p.chromium.launch();c=b.new_context(java_script_enabled=False);g=c.new_page();g.route('**/*',lambda r:r.fulfill(body=H,content_type='text/html; charset=utf-8') if r.request.url==U else r.abort());g.goto(U)
    h=g.evaluate("()=>{"+HB+"}");src=set(map(tuple,g.evaluate("[...document.querySelectorAll('style')].map(x=>[x.id,x.textContent])")));b.close()
    for v in vs:
      n,k=v.split('-');b=getattr(p,'chromium' if n=='c' else 'webkit').launch();R={}
      for w in(((390,)*5 if k=='sp' else (1280,)*5) if n=='c' else ((390,)*5 if k=='sp' else (1280,)*5)):  # WebKitも5回（3回だと、/saas/ で少ないほうの整い方が保存された。2026-12-25）
        for q in range(3):
          c=b.new_context(viewport={'width':w,'height':850},is_mobile=w<600,has_touch=w<600);off(c);pin(c)
          g=c.new_page();g.route(lambda x:x==U,lambda r:r.fulfill(body=t,content_type='text/html; charset=utf-8'))
          try:g.goto(U,timeout=60000);g.wait_for_timeout(8000 if n=='w' else 6000);break
          except Exception as e:
            c.close()
            if q==2:raise
        g.evaluate('()=>{let i=0;document.querySelectorAll("body *").forEach(e=>e.setAttribute("data-bk",i++))}');S=g.evaluate(J)
        s8=re.sub(r' data-bk="\d+"','',json.dumps(S['secs'],ensure_ascii=False))
        ch=g.evaluate(CJ);print('読み直しで変わる区画',S['rt']) if S['rt'] else 0;[x.update(h=re.sub(r' data-bk="\d+"','',x['h'])) for x in S['secs']];S['sl']=[re.sub(r' data-bk="\d+"','',x) for x in S['sl']]
        css=[x for x in S['st'] if tuple(x) not in src and not re.match(r'^(wg-fhold|fpbf|wg-lh|wg-font)',x[0])];hc=[x for x in S['html'].split() if x not in('wg-ready','wg-hold','wg-fhold','wg-pre')]
        # 今のトップは処理の先着順で、同じ幅でも整い方が2通りある。いちばん多く出た形を保存する（属性の並び順は無視）
        g.evaluate('scrollTo(0,0)');key=hashlib.md5(json.dumps(g.evaluate(JV)).encode()).hexdigest();nt=1
        if nt:R.setdefault(key,[]).append((w,{'h':h,'css':css,'hc':hc,'body':S['body'],'secs':S['secs'],'sl':S['sl'],'fm':S['fm'],'ch':''.join(ch),'same':{}}))
        c.close()
      m=max(R.values(),key=len);print(v,'整い方',[len(x) for x in R.values()]);assert len(m)>=2;json.dump(m[0][1],open(f'{OUT}{v}.json','w'),ensure_ascii=False)
      b.close();print('保存',v,os.path.getsize(f'{OUT}{v}.json')//1024,'KB',h,flush=True)
def compile_():
  R={v:json.load(open(f'{OUT}{v}.json')) for v in('c-sp','c-pc','w-sp','w-pc')};assert len({x['h'] for x in R.values()})==1
  os.makedirs('dist/b',exist_ok=True)
  # 飾りの記号（メニューの×など）も書体に入れる
  # o と O は必ず入れる。Linuxの文字描画（FreeType）は英字の太さの基準を o から測るため、無いと「S」などの幅が1pxずつ変わる（/saas/ の見出し。2026-12-25）
  CH=set('Oo')|set('あ0123456789%.,〜～（）「」、。？！｜・ もっと見る残り本×→＋－／›無料約分')
  for v,x in R.items():
    CH|=set(x.pop('ch'));x.pop('same')
    # 画面の幅から計算された大きさは、px のまま固定せず幅に合わせて変わる形に戻す（/company/ の地図の高さ、/business/ の下の固定ボタンの幅。2026-12-25）
    W=390 if v.endswith('sp') else 1280
    for s in x['secs']:
      s['h']=re.sub(r'(height: 0px; padding-bottom: )([\d.]+)px',lambda m:m[1]+'%.3f%%'%(float(m[2])/W*100),s['h'])
      if W==390:s['h']=re.sub(r'(<a [^>]*\bwg-cta-alt\b[^>]*?width: )390px',r'\g<1>100%',s['h'])
    # フォームは、写す時点の書体で文字を拾いきれないことがあるので、フォームの文字は全部入れる（2026-12-25）
    CH|={c for f in x.get('fm',[]) for c in re.sub(r'<style.*?</style>|<[^>]+>','',f[1],flags=re.S) if ord(c)>32}
    open(f'dist/b/p-{P}-{v}.js','w').write('window.__wgBake='+json.dumps(x,ensure_ascii=False,separators=(',',':')).replace('</script','<\\/script'))
  open(OUT+'ch.txt','w').write(''.join(sorted(CH)))
  T=os.environ.get('MINCHO','node_modules/@expo-google-fonts/shippori-mincho-b1')
  for w,f in((500,'500Medium'),(700,'700Bold')):
    subprocess.run(['pyftsubset',f'{T}/{f}/ShipporiMinchoB1_{f}.ttf','--text-file='+OUT+'ch.txt','--flavor=woff2','--layout-features=ccmp,locl,kern,liga,mark,mkmk,vert,vrt2',f'--output-file=dist/b/p-{P}-{w}.woff2'],check=True);print('書体',w,len(CH),'字',os.path.getsize(f'dist/b/p-{P}-{w}.woff2')//1024,'KB')
  ver=hashlib.md5(b''.join(open(f,'rb').read() for f in sorted(glob.glob(f'dist/b/p-{P}-*')))).hexdigest()[:8]
  open(f'dist/b/p-{P}.ver','w').write(ver);print(P,ver);loader()
# 全ページ共通の読み込み役。版の一覧に無いページでは何もしない
def loader(L=None):
  L=L if L is not None else {os.path.basename(f)[2:-4]:open(f).read() for f in glob.glob('dist/b/p-*.ver')}
  L={CF[k]['u'].strip('/'):[k,v,CF[k]['t'],CF[k].get('sp',0)] for k,v in sorted(L.items())};Q=lambda f:json.dumps(open(f).read(),ensure_ascii=False).replace('</','<\\/')
  j=open('head.js').read().replace('__BASE__',BASE).replace('__LIST__',json.dumps(L,separators=(',',':'))).replace('__CSS__',Q('theme.css')).replace('__COLOR__','{'+','.join(k+':'+Q(f'color-{k}.css') for k in sorted({x['t'] for x in CF.values()}))+'}').replace('__HASH__',HB)
  open('dist/lite-page.js','w').write(j);print('lite-page.js',len(j)//1024,'KB',len(L),'ページ');return j
F="""(()=>{let H=document.documentElement;window.__f=[];window.__n=0;let last=null,t0=0;
const vis=()=>!(H.hasAttribute('data-wgfhold')||H.classList.contains('wg-fhold')||H.hasAttribute('data-wglh')||H.classList.contains('wg-hold'));
const snap=()=>{const o={};let i=0;for(const e of document.querySelectorAll('body *')){if(/^(SCRIPT|STYLE|LINK|NOSCRIPT|BR|WBR|IFRAME)$/.test(e.tagName)||e.closest('svg,#mz-bar,#mz-rail,#mz-sbar,#mz-toast'))continue;const r=e.getBoundingClientRect();if(!r.width||r.top>innerHeight*3)continue;if(e.children.length&&!e.firstChild.data)continue;const s=getComputedStyle(e);if(s.visibility=='hidden')continue;let v=[r.left,r.top+scrollY,r.width,r.height].map(Math.round).join()+'|'+s.color+s.fontWeight+s.fontFamily.slice(0,20)+s.opacity+s.visibility+s.letterSpacing+s.fontSize;if(e.classList.contains('mz-lc'))v='n'+(e.textContent?1:0);o[e.tagName+'.'+(e.getAttribute('class')||'').slice(0,24)+'|'+e.textContent.trim().slice(0,14)+'#'+(i++)]=v}return o};
const go=()=>{H=document.documentElement;if(H&&document.body&&vis()&&document.readyState!='loading'){if(!t0)t0=performance.now();const n=snap();if(last){const d=[];for(const k in n)if(k in last){if(last[k]!==n[k])d.push([k,last[k],n[k]])}else d.push([k,'','new']);if(d.length)__f.push([Math.round(performance.now()-t0),d.length,d.slice(0,3)])}last=n;window.__n++}requestAnimationFrame(go)};requestAnimationFrame(go)})()"""
I="""(()=>{const go=()=>{const d=document.documentElement;if(!d)return setTimeout(go,0);let h=0;const on=()=>d.hasAttribute('data-wgfhold')||d.classList.contains('wg-fhold')||d.hasAttribute('data-wglh')||d.classList.contains('wg-hold');new MutationObserver(()=>{if(on())h=1;else if(h&&!window.__v)window.__v=performance.now()}).observe(d,{attributes:true})};go()})()"""
JV="""()=>{const o=[],c={},put=(k0,r,s)=>{c[k0]=(c[k0]||0)+1;o.push([k0+'#'+c[k0],Math.round(r[0]),Math.round(r[1]+scrollY),Math.round(r[2]),Math.round(r[3]),s])};
for(const e of document.querySelectorAll('body *')){if(/^(SCRIPT|STYLE|LINK|NOSCRIPT|WBR|BR|IFRAME|SPAN|P|B|EM|I|SMALL|MZ-K)$/.test(e.tagName)||e.closest('svg,.g-recaptcha'))continue;const r=e.getBoundingClientRect(),s=getComputedStyle(e);if(s.visibility=='hidden')continue;if(e.tagName=='A'&&s.display=='inline'&&s.backgroundColor=='rgba(0, 0, 0, 0)'&&s.borderTopWidth=='0px'&&s.boxShadow=='none')continue;put(e.tagName+'|'+(e.id||'')+'|'+e.textContent.replace(/[\\s\\u200b\\u2060]/g,'').slice(0,30),[r.left,r.top,r.width,r.height],[s.backgroundColor,s.borderTopWidth,s.borderTopColor,s.boxShadow].join('|'))}
const w=document.createTreeWalker(document.body,4),R=document.createRange();let n,q=null;const fl=()=>{if(q)put('字|'+q.t,[q.l,q.y,q.r-q.l,q.h],q.s);q=null};
while(n=w.nextNode()){const e=n.parentElement;if(/^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA)$/.test(e.tagName))continue;const s=getComputedStyle(e);if(s.visibility=='hidden')continue;const st=[s.color,s.fontSize,s.fontWeight,s.fontFamily.slice(0,20)].join('|');for(let i=0;i<n.data.length;i++){if(/[\\s\\u200b\\u2060]/.test(n.data[i]))continue;let j=i+1;while(j<n.data.length&&/[\\u200b\\u2060]/.test(n.data[j]))j++;/* 見えない文字が続くと、1字の幅が見えない文字にも割り振られるので、いっしょに測る（/scout/。2026-12-27） */R.setStart(n,i);R.setEnd(n,j);const r=R.getClientRects()[0];if(!r||!r.width)continue;if(q&&q.s==st&&Math.abs(q.y-r.top)<2&&r.left-q.r<8.6&&r.left>=q.r-2){q.t+=n.data[i];q.r=r.right}else{fl();q={t:n.data[i],s:st,l:r.left,r:r.right,y:r.top,h:r.height}}}}fl();
return [o,document.documentElement.scrollHeight,document.documentElement.scrollWidth-innerWidth]}"""
NG=[]
def ok(c,m):
  print(('OK ' if c else 'NG ')+m,flush=True)
  if not c:NG.append(m)
def serve(c,slow=False):
  c._ff=[]
  c.route(lambda x:'wg-site-assets/lite-page.js' in x,lambda r:r.fulfill(path='dist/lite-page.js',content_type=JS))
  def h(r):
    f='dist/b/'+r.request.url.split('/b/')[1].split('?')[0]
    # 書体だけを1.2秒遅らせる。以前は待つ間にほかの画像なども止まり、書体と関係ないロゴの遅れをちらつきと数えていた（2026-12-25）
    if slow and 'woff2' in f and c._ff is not None:c._ff.append((r,f));return
    send(r,f)
  def send(r,f):
    r.fulfill(path=f,headers={'access-control-allow-origin':'*','content-type':'font/woff2' if 'woff2' in f else JS})
  c._send=send;c.route(lambda x:'wg-site-assets/b/p-' in x,h)
  if slow:c._fa=[];c.route(lambda x:'fontawesome-webfont' in x,lambda r:c._fa.append(r))  # アイコンの書体は、画面が出たあとに届かせる（film）
def ctx(b,w,L,slow=False,init=None,sd=True):
  c=b.new_context(viewport={'width':w,'height':850},is_mobile=w<600,has_touch=w<600)
  if init:c.add_init_script(init)
  off(c);pin(c);H=page();t=put(H) if L else H
  c.route(lambda x:x.split('#')[0].split('?')[0]==U,lambda r:r.fulfill(body=t,content_type='text/html; charset=utf-8'))
  serve(c,slow)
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
    v=g.evaluate("i=>Math.round(document.querySelector(i).getBoundingClientRect().height)",i);n=n+1 if v==h else 0;h=v
    if n>=3:break
    g.wait_for_timeout(200)
  return h
# 出し入れの動きが止まってから読む（0.6秒続けて同じになるまで、最長6秒）
def still(g,js):
  h=None;n=0
  for _ in range(30):
    v=g.evaluate(js);n=n+1 if v==h else 0;h=v
    if n>=3:break
    g.wait_for_timeout(200)
  return h
def film(b,e,w,slow,sd):
  for q in range(3):  # 見張り自体が動いていなかった回（わざと変えた分も検知できない）だけ測り直す。変化が1件でもあれば測り直さず不合格
    c=ctx(b,w,1,slow,F,sd);g=c.new_page();er=[];g.on('pageerror',lambda x:er.append(str(x)[:80]));go(g,wait_until='domcontentloaded')
    if slow:
      g.wait_for_timeout(1200);H=c._ff;c._ff=None;[c._send(r,f) for r,f in H]
    g.wait_for_timeout(4500 if slow else 7000)
    if slow:[r.continue_() for r in c._fa];g.wait_for_timeout(4500)
    n,f,l=g.evaluate('__n'),g.evaluate('__f'),g.evaluate('window.__wgLitePage||0');g.evaluate("[...document.querySelectorAll('h1,h2,p,a,span,div')].find(e=>!e.children.length&&e.textContent.trim().length>2&&e.getBoundingClientRect().width>20&&e.getBoundingClientRect().top>0&&e.getBoundingClientRect().top<innerHeight*2&&getComputedStyle(e).visibility=='visible').style.setProperty('letter-spacing','2px','important')");g.wait_for_timeout(700);d=g.evaluate('__f.length')-len(f);c.close()
    if f or er or l!=1 or (n>30 and d>0):break
  # 件数が保存後に増えた分は、数字だけがその場で変わる（位置は動かない）。それ以外の変化は不合格
  ok(l==1 and n>30 and d>0 and not f and not er,f'ちらつき {e} {w} {"書体遅れ" if slow else ""} {"" if sd else "初めての人"} 保存方式={l} コマ={n} 検知={d} 変化={json.dumps(f[:2],ensure_ascii=False)[:400]} エラー={er}')
OPS={'開いた直後':None,'メニュー':"()=>{const b=document.querySelector('.btn_navigationToggle');if(b&&b.offsetHeight)b.click();return [...document.querySelectorAll('.m_navigationMenu a')].filter(a=>a.getBoundingClientRect().height>0).length}",'メニューの中を開く':"()=>{const b=document.querySelector('.btn_navigationToggle');if(b&&b.offsetHeight)b.click();document.querySelectorAll('.m_navigationMenu a.wglabel').forEach(a=>a.click());return [...document.querySelectorAll('.m_navigationMenu a')].filter(a=>a.getBoundingClientRect().height>0).length}"}
def look(b,e,w,op,u=U):
  B=None
  # 今までの方式は、開くたびに改行などが少し変わることがある。合うまで両方を測り直し、9回とも違えば不合格
  for q in range(9):
    B,r=look1(b,e,w,op,u,None,q==8)
    if r:return
# 保存した形を使わない幅では、今までの方式のまま動くこと
def old(b,e,w):
  c=ctx(b,w,1);g=c.new_page();er=[];g.on('pageerror',lambda x:er.append(str(x)[:80]));go(g);g.wait_for_timeout(6000);l=g.evaluate('window.__wgLitePage||0');v=g.evaluate("document.documentElement.hasAttribute('data-wglh')||getComputedStyle(document.body).opacity!='1'");x=g.evaluate('document.documentElement.scrollWidth-innerWidth');c.close()
  ok(l==0 and not v and x<=0 and not er,f'今までの方式の幅 {e} {w} 保存方式={l} 隠れたまま={v} はみ出し {x} エラー={er}')
# 書体を手元から一瞬で渡すと、今までの方式の整い方が変わってしまう（/saas/ の図の見出しが13pxでなく12pxになる）。書体は普通に読ませ、読めなかった分だけあとで読み直す（2026-12-25）
# それでも読めなかった書体は、同じファイルをページの中で読み直す（読めないまま比べると、物差しのほうが狂う）
FIX=r"""async()=>{const bad=[...document.fonts].filter(f=>f.status=='error');if(!bad.length)return '';const o=[];const rs=[];
for(const s of document.styleSheets){let r;try{r=[...s.cssRules]}catch(e){try{const x=new CSSStyleSheet();x.replaceSync(await(await fetch(s.href)).text());r=[...x.cssRules]}catch(e2){continue}}rs.push(...r.filter(x=>x.type==5))}
const nq=x=>x.replace(/["'\s]/g,'').toUpperCase();
for(const f of bad){const k=rs.find(r=>nq(r.style.getPropertyValue('font-family'))==nq(f.family)&&r.style.getPropertyValue('font-weight')==f.weight&&nq(r.style.getPropertyValue('unicode-range'))==nq(f.unicodeRange));const u=k&&(k.style.getPropertyValue('src').match(/url\(["']?([^"')]+)/)||[])[1];let m='見つからない';if(u)try{const d=await(await fetch(u)).arrayBuffer();const n=new FontFace(f.family.replace(/["']/g,''),d,{weight:f.weight,unicodeRange:f.unicodeRange});await n.load();document.fonts.add(n);m='直した'}catch(e){m=String(e).slice(0,60)}o.push(f.weight+f.unicodeRange.slice(0,24)+(u||'').slice(-14)+m)}
return o.join(' / ')}"""
WHY="t=>[...document.querySelectorAll('h1,h2,h3,h4,p,li,dt,dd,a')].filter(e=>e.textContent.replace(/[\\s\\u2060\\u200b]/g,'').includes(t)).slice(-1).map(e=>{const w=document.createTreeWalker(e,4),R=document.createRange(),o=[];let n;while(n=w.nextNode())for(let i=0;i<n.data.length&&o.length<40;i++){R.setStart(n,i);R.setEnd(n,i+1);const r=R.getBoundingClientRect();o.push(n.data[i]+Math.round(r.left*10)/10)}return e.outerHTML.replace(/\\u2060/g,'_').slice(0,500)+' '+o.join(' ')})[0]"
# 例外（2026-12-25 白メガネ社長の承認。原口のページだけ。pages.json の wrapok）：LinuxのWebKitでは、改行の位置が違っても合格にする（12/26 20:55 の承認でスマホ幅にも広げた）。
# SafariはApple製品にしか無く、同じ検査をMacのWebKitでもしている。Macで保存した改行がLinuxの書体と合わないことがあるため。全文・行数・行の位置・色・大きさ・ほかの部品は、今までどおり同じでなければ不合格
def wrap(A,B):
  f=lambda X:([x for x in X if x[0].startswith('字|')],{x[0]:x[1:] for x in X if not x[0].startswith('字|')});(a,m),(b,n)=f(A),f(B);s=lambda x:x[0][2:].rsplit('#',1)[0]
  if len(a)!=len(b) or ''.join(map(s,a))!=''.join(map(s,b)) or m.keys()!=n.keys():return False
  if any(abs(x[1]-y[1])>3 or abs(x[2]-y[2])>8 or abs(x[4]-y[4])>2 or x[5]!=y[5] or s(x)==s(y) and abs(x[3]-y[3])>3 for x,y in zip(a,b)):return False
  return sum(s(x)!=s(y) for x,y in zip(a,b))<=4 and all(abs(m[k][i]-n[k][i])<=(8 if i==1 else 3) for k in m for i in range(4)) and all(m[k][4]==n[k][4] for k in m)
# 例外（2026-12-26 白メガネ社長の承認。/voice/ と /saas/ だけ。pages.json の wkshift）：LinuxのWebKitでは、位置・幅・折り返しのずれを不合格に数えない。
# SafariはApple製品にしか無く、同じ検査をMacのWebKitでもしているため。文字の抜け・色・書体・はみ出し・押した結果・エラーは、今までどおり同じでなければ不合格
def shift(A,B):
  f=lambda X:([x for x in X if x[0].startswith('字|')],{x[0]:x[1:] for x in X if not x[0].startswith('字|')});(a,m),(b,n)=f(A),f(B);s=lambda L:''.join(x[0][2:].rsplit('#',1)[0] for x in L)
  return s(a)==s(b) and m.keys()==n.keys() and all(m[k][4]==n[k][4] for k in m) and {x[5] for x in a}=={x[5] for x in b}
def look1(b,e,w,op,u,B0,last):
  X=[]
  for L in((0,) if B0 else (0,1)):
    c=ctx(b,w,L);g=c.new_page();er=[];g.on('pageerror',lambda x:er.append(str(x)[:80]));go(g,u);g.wait_for_timeout(6000)
    g.add_style_tag(content='.mz-card{content-visibility:visible!important}*{animation:none!important;transition:none!important}');r=g.evaluate(OPS[op]) if OPS.get(op) else ''
    hd=g.evaluate("Math.round(document.querySelector('.p-header-fixed').getBoundingClientRect().height)") if u!=U else None  # 保存の側が、ヘッダーのすぐ下（本来の位置）に止まっていればよい。今までの方式は、縮む途中で決まって最大22pxずれることがある
    y=g.evaluate("i=>Math.round(document.getElementById(i).getBoundingClientRect().top)",u.split('#')[1]) if u!=U else 0  # ページ内リンクは、行き先の区画が画面のどこに出るかで比べる（ページの高さは今までの方式では開くたびに変わる）
    # 今までの方式が落ち着いたあとに同じ行き先へ飛び直した位置＝本来の位置。開いた直後は、整う途中に飛ぶので最大10pxずれる回がある（/news/）
    st=g.evaluate("i=>{const e=document.getElementById(i);scrollTo(0,0);e.scrollIntoView();return Math.round(e.getBoundingClientRect().top)}",u.split('#')[1]) if u!=U else None
    if u!=U:g.wait_for_timeout(900);st=g.evaluate("i=>{const e=document.getElementById(i);e.scrollIntoView();return Math.round(e.getBoundingClientRect().top)}",u.split('#')[1])
    g.evaluate("async()=>{for(let y=0;y<document.documentElement.scrollHeight;y+=700){scrollTo(0,y);await new Promise(r=>setTimeout(r,120))}scrollTo(0,0)}");g.wait_for_timeout(900)
    fx=g.evaluate(FIX)
    if fx:g.wait_for_timeout(700);last and print('      書体を読み直した','保存' if L else '今',fx)
    X.append((g.evaluate(JV),r,er,y,g.evaluate('window.__wgLitePage||0'),g.evaluate("[...document.fonts].filter(f=>f.status=='error'||f.status=='loading').map(f=>f.family+f.weight+f.status).slice(0,4)"),st));c.close()
  A,B=(X[0],B0) if B0 else X;a={x[0]:x[1:] for x in A[0][0]};q={x[0]:x[1:] for x in B[0][0]};see=lambda t:t[2]*t[3]>0
  # 日付の文字の大きさは、今までの方式では開くたびに12pxと13pxが入れ替わることがあるため、カードの日付は位置と大きさ（2pxまで）で比べる
  def dif(k):
    x,y=a[k],q[k]
    if not see(x) and not see(y):return False
    # PCのSafariはMacにしか無く、保存もMacで行う。LinuxのWebKitはボタンの文字幅が違うので、ヘッダーのボタンの横位置と幅だけ3pxまで許す（MacのWebKitでは2pxのまま）
    m=3 if e=='webkit' and w>=1180 and sys.platform=='linux' and x[1]<60 else 2
    if any(abs(x[i]-y[i])>(m if i<3 else 2) for i in(0,2,3)) or abs(x[1]-y[1])>8:return True
    return x[4]!=y[4] 
  ch=[k for k in a if k in q and dif(k)];mi=[k for k in a if k not in q and see(a[k]) and not k.startswith('SPAN|||')]
  if (ch or mi) and C0.get('wrapok') and e=='webkit' and sys.platform=='linux' and wrap(A[0][0],B[0][0]):print('例外（改行の位置だけの違い）',mi[:2],[k[:40] for k in ch[:3]]);ch=[];mi=[]
  hs=8
  if (ch or mi or abs(A[0][1]-B[0][1])>8) and C0.get('wkshift') and e=='webkit' and sys.platform=='linux' and shift(A[0][0],B[0][0]):print('例外（LinuxのWebKitだけの位置・折り返しのずれ）',mi[:2],[k[:40] for k in ch[:2]],A[0][1],B[0][1]);ch=[];mi=[];hs=120
  good=B[4]==1 and not ch and not mi and abs(A[0][1]-B[0][1])<=hs and B[0][2]<=0 and A[1]==B[1] and A[2]==B[2] and (abs(A[3]-B[3])<=8 or hd is not None and abs(B[3]-hd)<=2 or A[6] is not None and hd is not None and hd-2<=B[3]<=max(hd,A[6])+2)  # ヘッダーに隠れず、決められた余白の内側に止まっていれば正しい位置。今までの方式は、検査機が遅いと96〜119pxの間で毎回変わる（/news/。2026-12-26）

  if not good and not last:return B,False
  ok(good,f'見た目 {e} {w} {op}{u[len(U):]} 高さ {A[0][1]}/{B[0][1]} はみ出し {B[0][2]} 比較 {len(a)} 違い {len(ch)} 消えた {mi[:2]} 結果 {A[1]}/{B[1]} 位置 {A[3]}/{B[3]} エラー {B[2]}')
  for k in ch[:5]:print('     ',k[:70],a[k],q[k])
  if ch and not good and len(ch)<=4 and ch[0].startswith('字|'):  # 原因を追えるように、違った行の中身と1文字ずつの位置を残す
    for L in(0,1):
      c=ctx(b,w,L);g=c.new_page();go(g);g.wait_for_timeout(6000);print('      中身','保存' if L else '今',g.evaluate(WHY,ch[0][2:].rsplit('#',1)[0]));c.close()
  if not good:print('      書体の読み込み残り 今',A[5] if len(A)>5 else '','保存',B[5])
  return B,True
def func1(b,e,w):
  R=[]
  for L in(0,1):
    c=ctx(b,w,L,init="window.__g=[];window.dataLayer=window.dataLayer||[];const _p=dataLayer.push;dataLayer.push=function(a){try{if(a&&a[0]=='event')__g.push(a[1]+JSON.stringify(a[2]||{}).slice(0,80))}catch(e){}return _p.apply(this,arguments)}")
    g=c.new_page();go(g);g.wait_for_timeout(5500);o={};o['言語']=g.evaluate('document.documentElement.lang')
    if w>=769:g.evaluate('scrollTo(0,1500)');g.wait_for_timeout(900);o['下に進んだときのヘッダーの高さ']=settle(g,'.p-header-fixed');g.evaluate('scrollTo(0,0)');g.wait_for_timeout(700)
    if w<600:o['メニューの＋']=plus(g);ok(not any(o['メニューの＋']) if C0.get('nomenu') else o['メニューの＋'] and o['メニューの＋']==[True,False]*(len(o['メニューの＋'])//2),f'メニューの＋ {e} {w} {"保存" if L else "今"} {o["メニューの＋"]}');g.evaluate('window.__g=[]')
    o['リンク全部']=g.evaluate("(()=>{const l=[...document.querySelectorAll('body a')].map(a=>a.getAttribute('href')+(a.target||''));return l.length+' '+l.join().split('').reduce((h,c)=>(h*33+c.charCodeAt(0))>>>0,5381)})()")
    o['本文']=g.evaluate("(()=>{const t=document.body.innerText.replace(/[\\s\\u2060\\u200b]/g,'');return t.length+' '+t.split('').reduce((h,c)=>(h*33+c.charCodeAt(0))>>>0,5381)})()")
    o['見出し']=g.evaluate("[...document.querySelectorAll('h1,h2,h3')].map(x=>x.tagName+x.textContent.replace(/[\\s\\u2060\\u200b]/g,'')).join()")
    o['画像']=g.evaluate("[...document.images].map(i=>(i.getAttribute('src')||'').slice(-50)+i.alt).join()")
    o['構造化データ']=g.evaluate("[...document.querySelectorAll('script[type=\"application/ld+json\"]')].map(s=>JSON.stringify(JSON.parse(s.textContent)).length).join()")
    v=[]
    for y in(0,500,1500,3000,99999):
      g.evaluate('y=>scrollTo(0,y)',y);g.wait_for_timeout(700);v.append(still(g,"[...document.querySelectorAll('.p-header-nav-floating-btn a,.p-header-nav-floating-btn__top,header a,.p-header-fixed a')].map(a=>{const r=a.getBoundingClientRect(),s=getComputedStyle(a);return r.width>0&&r.top<innerHeight&&r.bottom>0&&s.visibility=='visible'&&s.opacity>0?Math.round(r.top):'-'}).join()"))
    o['固定ボタンとヘッダー']=v;g.evaluate("scrollTo(0,0)")
    g.evaluate("document.addEventListener('click',e=>{if(e.target.closest('a'))e.preventDefault()})");c.route(lambda x:True,lambda r:r.fulfill(status=204,body='') if r.request.is_navigation_request() else r.fallback())
    g.evaluate("[...document.querySelectorAll('a[href*=\"/entry\"],a[href*=\"/business\"],a[href*=\"/magazine\"],a[href*=\"/case-study\"],a[href*=\"/member\"]')].forEach(a=>a.click())");g.wait_for_timeout(500);o['計測']=sorted(set(g.evaluate('__g')))
    g.evaluate("scrollTo(0,1800)");g.wait_for_timeout(500);y0=round(g.evaluate('scrollY')/40);c.unroute_all();off(c);pin(c);c.route(lambda x:x==U,lambda r:r.fulfill(body=page() if not L else put(page()),content_type='text/html; charset=utf-8'));serve(c);a=U+'faq/';g.route(lambda x:x==a,lambda r:r.fulfill(body='<title>x</title>x',content_type='text/html'));g.goto(a);g.go_back();g.wait_for_timeout(4000);o['戻ったときの位置']=round(g.evaluate('scrollY')/40);o['_y0']=y0
    c.close();R.append(o)
  return R
def func(b,e,w):
  for q in range(3):  # 固定ボタンの出し入れやフォームの用意は、検査の機械では間に合わない回がある（/business/ の今までの方式でフォームの一部がまだ無かった）。違ったときだけ両方を測り直し、3回とも違えば不合格
    R=func1(b,e,w)
    if all(R[0][k]==R[1][k] for k in R[0] if k not in('戻ったときの位置','_y0')):break
  y0=R[1].pop('_y0');R[0].pop('_y0')
  for k in R[0]:
    # 今までの方式は、短いページだと元の位置まで戻りきらない回がある（/privacy/）。離れる前にいた位置へ戻っていれば正しい
    s=k!='戻ったときの位置' and R[0][k]==R[1][k] or k=='戻ったときの位置' and (abs(R[0][k]-R[1][k])<=1 or abs(R[1][k]-y0)<=1)
    ok(s,f'機能 {e} {w} {k} 今={str(R[0][k])[:200 if s else 900]} 保存={str(R[1][k])[:200 if s else 900]}')
def speed(b,w,th,lim):
  R={0:[],1:[]}
  for i in range(7):
    for L in(0,1):
      c=ctx(b,w,L,init=I,sd=False);g=c.new_page();d=c.new_cdp_session(g);d.send('Emulation.setCPUThrottlingRate',{'rate':th});go(g);g.wait_for_timeout(3000);R[L].append(g.evaluate("(window.__v||99999)-performance.getEntriesByType('navigation')[0].responseEnd"));c.close()
  o,n=ST.median(R[0]),ST.median(R[1]);ok(n<=lim and n<o,f'速さ {w} 今 {o:.0f}ms 保存 {n:.0f}ms（上限 {lim}ms）')
# 押せる部品を全部押して、今までの方式と同じ反応か（bake/press.py）
def pushes(b,e,w):
  def once(L):
    c=ctx(b,w,L);press.guard(c);g=c.new_page();er=[];g.on('pageerror',lambda x:er.append(str(x)[:90]));go(g);g.wait_for_timeout(5500);L and not g.evaluate('window.__wgLitePage') and er.append('保存方式で開けていない');r=press.run(g,w<600,C0.get('skip',''));c.close();return r,er
  D,er,n,m,v,kb=press.check(once)
  ok(not D and not er and n>5 and m>0,f'押せるか {e} {w} 部品 {n} 押した {m} 変化あり {v} かぶり {kb[:4]} 違い {json.dumps(D[:5],ensure_ascii=False)[:900]} エラー {er}')
# 申し込みフォーム：実際に入力・送信して、エラー表示と送信内容が今までの方式と同じか（送信は止めて、中身だけ見る）
FILL="""()=>{const f=document.querySelector(FQ),E=f.elements,ev=(e,...t)=>t.forEach(n=>e.dispatchEvent(new Event(n,{bubbles:true}))),seen={};for(const e of E){if(!e.name||e.type=='hidden'||e.type=='file'||e.disabled||e.name=='website')continue;if(e.type=='checkbox'||e.type=='radio'){if(!seen[e.name]){seen[e.name]=1;if(!e.checked)e.click()}}else if(e.tagName=='SELECT'){e.selectedIndex=Math.min(3,e.options.length-1);ev(e,'input','change')}else{e.value=e.type=='email'||/mail/.test(e.name)?'test@example.com':e.type=='tel'||/tel/.test(e.name)?'09012345678':/kana/.test(e.name)?'テスト タロウ':/url|site/i.test(e.name)?'https://whiteglasses.co.jp':'テスト 太郎';ev(e,'input','change','blur','focusout')}}return [...E].filter(e=>e.name).map(e=>e.name+'='+e.type+':'+(e.type=='checkbox'||e.type=='radio'?e.checked:e.value)).join('&')}"""
MSG="""()=>[...document.querySelectorAll('.err,.wgv-msg,.ng,button')].filter(x=>x.closest(FQ)&&x.offsetHeight).map(x=>x.tagName+(x.classList.contains('ng')?'.ng':'')+':'+x.textContent.replace(/[\\s\\u2060]/g,'').slice(0,60))"""
def form(es):
  from playwright.sync_api import sync_playwright
  FQ=json.dumps(C0['form'])
  with sync_playwright() as p:
    for e in es:
      b=getattr(p,e).launch()
      for q in range(3):
        X=[]
        for L in(0,1):
          c=ctx(b,390,L);S=[]
          def h(r):
            if r.request.method=='POST':S.append(r.request.post_data or '');r.fulfill(body='{"ok":true}',content_type='application/json',headers={'access-control-allow-origin':'*'})
            else:r.fallback()
          c.route(lambda x:'script.google' in x,h);g=c.new_page();er=[];g.on('pageerror',lambda x:er.append(str(x)[:80]) if 'www.google.com' not in str(x) else None);go(g,U+C0.get('dry',''));g.wait_for_timeout(7000);o={};J=lambda s:g.evaluate(s.replace('FQ',FQ))
          SB="()=>document.querySelector(FQ).querySelector('.send,button[type=submit]').click()"
          J(SB);g.wait_for_timeout(900);o['空で送信']=J(MSG);o['入力']=J(FILL);g.wait_for_timeout(1200);o['入力後の表示']=J(MSG);J(SB);g.wait_for_timeout(5000)
          o['送信の中身']=[re.sub(r'"elapsed":\d+','',re.sub(r'\d{10,}|0[23]AF[\w-]+|0cAF[\w-]+','#',x)) for x in S];o['送信できた']=len(S);o['エラー']=er;X.append(o);c.close()
        if X[0]==X[1] and X[0]['送信できた']==1:break
      for k in X[0]:ok(X[0][k]==X[1][k] and (k!='送信できた' or X[1][k]==1),f'フォーム {e} {k} 今={str(X[0][k])[:160 if X[0][k]==X[1][k] else 900]} 保存={str(X[1][k])[:160 if X[0][k]==X[1][k] else 900]}')
      b.close()
def verify(es,sp=True):
  global AN
  S=re.findall(r'<div[^>]*class="pera1-section[^>]*\bid="(section-\d+)"',page()) or re.findall(r'\bid="(section-\d+)"',page());AN=C0.get('anchor') or S[len(S)//2]
  from playwright.sync_api import sync_playwright
  with sync_playwright() as p:
    for e in es:
      b=getattr(p,e).launch()
      PC=not C0.get('sp')  # sp：PCでは今までの方式のほうが速いページ。スマホだけ保存方式にする
      for w in(390,1280):  # ならし運転。起動直後は書体の到着や動きが遅れるので、測る前に1回ずつ開く
        for L in(0,1):c=ctx(b,w,L);g=c.new_page();go(g);g.wait_for_timeout(5000);c.close()
      for w in(390,1280) if PC else(390,):
        for sl,sd in((0,1),(1,1),(0,0)):film(b,e,w,sl,sd)
        func(b,e,w)
        pushes(b,e,w)
        for op in OPS:
          if op!='メニュー':look(b,e,w,op)
        look(b,e,w,'',U+'#'+AN)
      for w in(360,430,1440) if PC else(360,430):look(b,e,w,'開いた直後')
      for w in(320,820) if PC else(320,820,1280,1440):old(b,e,w)
      if e=='chromium' and sp:speed(b,390,2,2500 if os.environ.get('CI') else 2000);PC and speed(b,1280,1,2000)
      b.close()
  print('不合格',len(NG));sys.exit(1 if NG else 0)
if __name__=='__main__':
  a=sys.argv[1]
  if a=='loader':loader();sys.exit(0)
  if not P:  # 全ページ
    if a=='fetch':
      G=[];
      for k in CF:
        if CF[k].get('stop'):continue
        r=subprocess.run([sys.executable]+sys.argv+['--one'],env={**os.environ,'PAGE':k},capture_output=True,text=True);print(k,r.stdout.strip()[-80:],r.stderr[-200:]);G+=[k] if 'GO' in r.stdout else []
      os.makedirs('src',exist_ok=True);json.dump(G,open('src/go.json','w'));n=max(1,-(-len(G)//2));print('chunks='+json.dumps(['%d-%d'%(i,n) for i in range(n)]));print('go=%d'%bool(G));sys.exit(0)
    bad=0;os.makedirs('res',exist_ok=True)
    G=json.load(open('src/go.json'));i,n=map(int,os.environ.get('CHUNK','0-1').split('-'))
    G=[k for k in G[i::n] if a!='verify' or os.path.exists(f'dist/b/p-{k}.ver')]  # 保存できなかったページは検査しない（次の回でやり直し）
    for k in G:
      with open(f'res/{k}.txt','w') as f:
        p=subprocess.Popen([sys.executable,'-u']+sys.argv,env={**os.environ,'PAGE':k},stdout=subprocess.PIPE,stderr=subprocess.STDOUT,text=True)
        o=[]
        for l in p.stdout:o.append(l);print(k,l,end='',flush=True)
        n=p.wait()
        if n and a=='verify' and not any(x.startswith('NG ') for x in o):  # 通信の途切れなど、見た目と関係なく途中で止まったときは、そのページだけ最初からやり直す（1ページ欠けると全ページの反映が見送られるため。2026-12-26）
          o=['途中で止まったのでやり直した：%s\n'%(o[-1].strip()[:200] if o else '')];p=subprocess.Popen([sys.executable,'-u']+sys.argv,env={**os.environ,'PAGE':k},stdout=subprocess.PIPE,stderr=subprocess.STDOUT,text=True)
          for l in p.stdout:o.append(l);print(k,l,end='',flush=True)
          n=p.wait()
        f.writelines(o);bad+=n!=0;f.write('終了 %d\n'%n)
    sys.exit(1 if bad and (a=='bake' or bad==len(G) and a=='compile') else 0)
  if a=='fetch':print('GO' if fetch() else '変わりなし')
  if a=='bake':bake(sys.argv[2].split(','))
  if a=='compile':compile_()
  if a=='verify':
    if C0.get('form'):form(sys.argv[2].split(','))
    if C0.get('steps'):import steps;steps.main(sys.argv[2].split(','))
    verify(sys.argv[2].split(','),'--nospeed' not in sys.argv)
