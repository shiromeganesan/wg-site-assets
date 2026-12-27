# トップページの「整形済み」を保存して、計算なし・ちらつきなしで表示する（記事の bake と同じ考え方）
# python3 top.py fetch | bake <c-sp,c-pc,w-sp,w-pc> | compile | verify <chromium,webkit> | sig
import re,json,hashlib,sys,os,time,glob,subprocess,urllib.request,statistics as ST
HERE=os.path.dirname(os.path.abspath(__file__));ROOT=os.path.dirname(HERE);sys.path.insert(0,os.path.join(ROOT,'bake'))
from common import plus
# 照合：本文の文字とリンク（スクリプト・スタイルを除く）
HB="let h=5381;const S=[...document.body.children].filter(x=>/^section-/.test(x.id));for(const s of S){const w=document.createTreeWalker(s,5);let n;while(n=w.nextNode()){let t='';if(n.nodeType==3){if(/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName))continue;t=n.data.replace(/\\s+/g,'')}else if(n.nodeName=='A')t=n.getAttribute('href')||'';else if(n.nodeName=='IMG')t=(n.getAttribute('data-src')||n.getAttribute('src')||'').slice(-60);for(let i=0;i<t.length;i++)h=(h*33+t.charCodeAt(i))>>>0}}return h.toString(36)"
os.chdir(HERE)
U='https://whiteglasses.co.jp/';BASE='https://shiromeganesan.github.io/wg-site-assets/';JS='application/javascript; charset=utf-8'
EX='https://script.google.com/macros/s/AKfycbxJ-M1UHx6c8-U_frrF1QSlRpjAQTDMum-gLg0IkxmoZqfrVbcU4ofavAh8AIb7qOD-cw/exec?a='
SK=('google-analytics','googletagmanager','clarity')
TAG='<script id="wg-toplite" src="'+BASE+'lite-top.js"></script>'
def get(u):
  for i in range(4):
    try:return urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/140 Safari/537.36'}),timeout=60).read().decode()
    except Exception as e:
      err=e;time.sleep(4)
  raise err
def sig(h):
  t=re.sub(r'<script id="wg-toplite".*?</script>','',h,flags=re.S);t=re.sub(r'\?\d{9,}','',t);t=re.sub(r'<meta[^>]*csrf[^>]*>|(csrf|token)[^>]*>','',t)
  t=re.sub(r'<body[^>]*>',lambda m:re.sub(r'padding-top: ?\d+px;?|\bclass="[^"]*"','',m[0]),t)  # ペライチが返すたびに並びや値が変わるだけの所は見ない
  m=hashlib.md5(re.sub(r'\s+','',t).encode());pass
  for f in ['site-font.js']+['bake/common.py','top/top.py','top/head.js','top/theme.css']:m.update(open(os.path.join(ROOT,f),'rb').read())
  return m.hexdigest()[:12]
def fetch():
  os.makedirs('src',exist_ok=True);h=get(U);open('src/page.html','w').write(h)
  s=sig(h);M=json.load(open('state.json')) if os.path.exists('state.json') else {}
  open('src/sig','w').write(s);print('go=%s'%(1 if '--force' in sys.argv or s!=M.get('sig') and (s!=M.get('ng') or M.get('n',1)<3) else 0))  # 不合格でも3回までは自動でやり直す（検査中にページが直されると、その回だけ落ちるため。2026-12-26）
FN=['wg-sitefont']
def page():return re.sub(r'<script id="wg-toplite".*?</script>','',open('src/page.html').read(),flags=re.S)
def off(c):c.route(lambda x:any(q in x for q in SK),lambda r:r.abort())
def pin(c):
  for f,ty in(('site-font.js',JS),):
    def z(f=f,ty=ty):c.route(lambda x:'wg-site-assets/'+f in x,lambda r:r.fulfill(path=os.path.join(ROOT,f),headers={'access-control-allow-origin':'*','content-type':ty}))
    z()
J="""()=>{const D=document,c=D.body.cloneNode(true);c.querySelectorAll('script:not([type="application/ld+json"])').forEach(x=>x.remove());[...c.querySelectorAll('*')].forEach(e=>{/* スクロールで出る演出の印は、開くたびにペライチが付けるので保存しない */['data-aos','data-aos-duration','data-aos-easing','data-aos-delay'].forEach(k=>e.removeAttribute(k));if(/aos-/.test(e.className)&&e.classList){e.classList.remove('aos-init','aos-animate')}});const sl=[];[...c.querySelectorAll('p p,p div,p ul,p ol,p table,p section,p h2,p h3,p dl,a a')].reverse().forEach(e=>{const k=D.createElement('i');k.setAttribute('data-wgslot',sl.length);sl.push(e.outerHTML);e.replaceWith(k)});const secs=[...c.children].filter(s=>!/^(STYLE|SCRIPT|LINK|NOSCRIPT|IFRAME)$/.test(s.tagName)).map(s=>({t:s.tagName,i:s.id,a:[...s.attributes].filter(x=>x.name!='id'&&x.name!='data-bk').map(x=>[x.name,x.value]),h:s.innerHTML}));return {sl,rt:secs.filter(s=>{const q=D.createElement('div');q.innerHTML=s.h;return q.innerHTML!==s.h}).map(s=>s.i),secs,st:[...D.head.querySelectorAll('style'),...[...D.body.children].filter(x=>x.tagName=='STYLE')].map(x=>[x.id,x.textContent]),html:D.documentElement.className,body:[...D.body.attributes].map(x=>[x.name,x.value])}}"""
CJ='''()=>{const o=new Set,w=document.createTreeWalker(document.body,4);let n;while(n=w.nextNode()){const e=n.parentElement;if(/SCRIPT|STYLE/.test(e.tagName))continue;if(/^"?Shippori/.test(getComputedStyle(e).fontFamily))for(const c of n.data)o.add(c)}return [...o]}'''
MG='''([S,F])=>{for(const k in S){const d=new DOMParser().parseFromString('<!doctype html><body><div id=x>'+S[k].h+'</div>','text/html').getElementById('x');d.querySelectorAll('[data-bk]').forEach(e=>{const f=F[e.getAttribute('data-bk')];e.removeAttribute('data-bk');if(!f)return;for(const a in f[0])e.setAttribute(a,f[0][a]);if(f[1]&&f[1][0])e.style.setProperty('font-size',f[1][0],f[1][1])});S[k].h=d.innerHTML}return S}'''
def sfont(g,H):
  src=re.search(r'<script id="wg-sitefont"[^>]*src="([^"]+)"',H)[1]
  g.evaluate("u=>new Promise(r=>{const s=document.createElement('script');s.src=u;s.onload=s.onerror=r;document.head.appendChild(s)})",src);g.wait_for_timeout(3500)
  return g.evaluate("()=>{const o={};document.querySelectorAll('[data-bk]').forEach(e=>{const a={};['data-wgfs','data-wgfsg','data-wg15','data-wg15g'].forEach(k=>{if(e.hasAttribute(k))a[k]=e.getAttribute(k)});if(Object.keys(a).length)o[e.getAttribute('data-bk')]=[a,(a['data-wgfs']||a['data-wg15'])?[e.style.getPropertyValue('font-size'),e.style.getPropertyPriority('font-size')]:null]});return o}")

def bake(vs):
  from playwright.sync_api import sync_playwright
  H=page();t=H;os.makedirs('out',exist_ok=True)
  for i in []:t,n=re.subn(r'<script id="%s"[^>]*>.*?</script>'%i,'',t,flags=re.S);assert n,i
  with sync_playwright() as p:
    b=p.chromium.launch();c=b.new_context(java_script_enabled=False);g=c.new_page();g.route('**/*',lambda r:r.fulfill(body=H,content_type='text/html; charset=utf-8') if r.request.url==U else r.abort());g.goto(U)
    h=g.evaluate("()=>{"+HB+"}");src=set(map(tuple,g.evaluate("[...document.querySelectorAll('style')].map(x=>[x.id,x.textContent])")));b.close()
    for v in vs:
      n,k=v.split('-');b=getattr(p,'chromium' if n=='c' else 'webkit').launch();R={}
      for w in(((390,)*8 if k=='sp' else (1280,)*8) if n=='c' else ((390,)*3 if k=='sp' else (1280,)*3)):
        for q in range(3):
          c=b.new_context(viewport={'width':w,'height':850},is_mobile=w<600,has_touch=w<600);off(c);pin(c)
          g=c.new_page();g.route(lambda x:x==U,lambda r:r.fulfill(body=t,content_type='text/html; charset=utf-8'))
          try:g.goto(U,timeout=60000);g.wait_for_timeout(6000);break
          except Exception as e:
            c.close()
            if q==2:raise
        g.evaluate('()=>{let i=0;document.querySelectorAll("body *").forEach(e=>e.setAttribute("data-bk",i++))}');S=g.evaluate(J)
        s8=re.sub(r' data-bk="\d+"','',json.dumps(S['secs'],ensure_ascii=False))
        ch=g.evaluate(CJ);print('読み直しで変わる区画',S['rt']) if S['rt'] else 0;[x.update(h=re.sub(r' data-bk="\d+"','',x['h'])) for x in S['secs']];S['sl']=[re.sub(r' data-bk="\d+"','',x) for x in S['sl']]
        css=[x for x in S['st'] if tuple(x) not in src and not re.match(r'^(wg-fhold|fpbf|wg-lh|wg-font)',x[0])];hc=[x for x in S['html'].split() if x not in('wg-ready','wg-hold','wg-fhold','wg-pre')]
        # 今のトップは処理の先着順で、同じ幅でも整い方が2通りある。いちばん多く出た形を保存する（属性の並び順は無視）
        g.evaluate('scrollTo(0,0)');key=hashlib.md5(json.dumps(g.evaluate(JV)).encode()).hexdigest();nt=g.evaluate("(()=>{const t=document.querySelector('.wgx-tagnote');return !t||!!t.closest('[data-wgpurpose]')&&getComputedStyle(t).color=='rgb(255, 255, 255)'})()")  # 注記は紺地の中に白文字（12/24 社長の承認で固定）
        if nt:R.setdefault(key,[]).append((w,{'h':h,'css':css,'hc':hc,'body':S['body'],'secs':S['secs'],'sl':S['sl'],'ch':''.join(ch),'same':{}}))
        c.close()
      m=max(R.values(),key=len);print(v,'整い方',[len(x) for x in R.values()]);assert len(m)>=2;json.dump(m[0][1],open(f'out/{v}.json','w'),ensure_ascii=False)
      b.close();print('保存',v,os.path.getsize(f'out/{v}.json')//1024,'KB',h,flush=True)
def compile_():
  R={v:json.load(open(f'out/{v}.json')) for v in('c-sp','c-pc','w-sp','w-pc')};assert len({x['h'] for x in R.values()})==1
  os.makedirs('dist/b',exist_ok=True)
  # 飾りの記号（メニューの×など）も書体に入れる
  CH=set('あ0123456789%.,〜～（）「」、。？！｜・ もっと見る残り本×→＋－／›無料約分')
  for v,x in R.items():
    CH|=set(x.pop('ch'));x.pop('same')
    open(f'dist/b/top-{v}.js','w').write('window.__wgBake='+json.dumps(x,ensure_ascii=False,separators=(',',':')).replace('</script','<\\/script'))
  open('ch.txt','w').write(''.join(sorted(CH)))
  T=os.environ.get('MINCHO','node_modules/@expo-google-fonts/shippori-mincho-b1')
  for w,f in((500,'500Medium'),(700,'700Bold')):
    subprocess.run(['pyftsubset',f'{T}/{f}/ShipporiMinchoB1_{f}.ttf','--text-file=ch.txt','--flavor=woff2','--layout-features=*',f'--output-file=dist/b/top-{w}.woff2'],check=True);print('書体',w,len(CH),'字',os.path.getsize(f'dist/b/top-{w}.woff2')//1024,'KB')
  ver=hashlib.md5(b''.join(open(f,'rb').read() for f in sorted(glob.glob('dist/b/top-*')))).hexdigest()[:8]
  j=open('head.js').read().replace('__BASE__',BASE).replace('__VER__',ver).replace('__CSS__',json.dumps(open('theme.css').read(),ensure_ascii=False).replace('</','<\\/')).replace('__HASH__',HB)
  open('dist/lite-top.js','w').write(j);print('lite-top.js',len(j)//1024,'KB',ver)
F="""(()=>{let H=document.documentElement;window.__f=[];window.__n=0;let last=null,t0=0;
const vis=()=>!(H.hasAttribute('data-wgfhold')||H.classList.contains('wg-fhold')||H.hasAttribute('data-wglh')||H.classList.contains('wg-hold'));
const snap=()=>{const o={};let i=0;for(const e of document.querySelectorAll('body *')){if(/^(SCRIPT|STYLE|LINK|NOSCRIPT|BR|WBR|IFRAME)$/.test(e.tagName)||e.closest('svg,#mz-bar,#mz-rail,#mz-sbar,#mz-toast'))continue;const r=e.getBoundingClientRect();if(!r.width||r.top>innerHeight*3)continue;if(e.children.length&&!e.firstChild.data)continue;const s=getComputedStyle(e);let v=[r.left,r.top+scrollY,r.width,r.height].map(Math.round).join()+'|'+s.color+s.fontWeight+s.fontFamily.slice(0,20)+s.opacity+s.visibility+s.letterSpacing+s.fontSize;if(e.classList.contains('mz-lc'))v='n'+(e.textContent?1:0);o[e.tagName+'.'+(e.getAttribute('class')||'').slice(0,24)+'|'+e.textContent.trim().slice(0,14)+'#'+(i++)]=v}return o};
const go=()=>{H=document.documentElement;if(H&&document.body&&vis()&&document.readyState!='loading'){if(!t0)t0=performance.now();const n=snap();if(last){const d=[];for(const k in n)if(k in last){if(last[k]!==n[k])d.push([k,last[k],n[k]])}else d.push([k,'','new']);if(d.length)__f.push([Math.round(performance.now()-t0),d.length,d.slice(0,3)])}last=n;window.__n++}requestAnimationFrame(go)};requestAnimationFrame(go)})()"""
I="""(()=>{const go=()=>{const d=document.documentElement;if(!d)return setTimeout(go,0);let h=0;const on=()=>d.hasAttribute('data-wgfhold')||d.classList.contains('wg-fhold')||d.hasAttribute('data-wglh')||d.classList.contains('wg-hold');new MutationObserver(()=>{if(on())h=1;else if(h&&!window.__v)window.__v=performance.now()}).observe(d,{attributes:true})};go()})()"""
JV="""()=>{const o=[],c={},put=(k0,r,s)=>{c[k0]=(c[k0]||0)+1;o.push([k0+'#'+c[k0],Math.round(r[0]),Math.round(r[1]+scrollY),Math.round(r[2]),Math.round(r[3]),s])};
for(const e of document.querySelectorAll('body *')){if(/^(SCRIPT|STYLE|LINK|NOSCRIPT|WBR|BR|IFRAME|SPAN|P|B|EM|I|SMALL|MZ-K)$/.test(e.tagName)||e.closest('svg'))continue;const r=e.getBoundingClientRect(),s=getComputedStyle(e);if(s.visibility=='hidden')continue;put(e.tagName+'|'+(e.id||'')+'|'+e.textContent.replace(/[\\s\\u200b\\u2060]/g,'').slice(0,30),[r.left,r.top,r.width,r.height],[s.backgroundColor,s.borderTopWidth,s.borderTopColor,s.boxShadow].join('|'))}
const w=document.createTreeWalker(document.body,4),R=document.createRange();let n,q=null;const fl=()=>{if(q)put('字|'+q.t,[q.l,q.y,q.r-q.l,q.h],q.s);q=null};
while(n=w.nextNode()){const e=n.parentElement;if(/^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA)$/.test(e.tagName))continue;const s=getComputedStyle(e);if(s.visibility=='hidden')continue;const st=[s.color,s.fontSize,s.fontWeight,s.fontFamily.slice(0,20)].join('|');for(let i=0;i<n.data.length;i++){if(/[\\s\\u200b\\u2060]/.test(n.data[i]))continue;R.setStart(n,i);R.setEnd(n,i+1);const r=R.getBoundingClientRect();if(!r.width)continue;if(q&&q.s==st&&Math.abs(q.y-r.top)<2&&r.left-q.r<8&&r.left>=q.r-2){q.t+=n.data[i];q.r=r.right}else{fl();q={t:n.data[i],s:st,l:r.left,r:r.right,y:r.top,h:r.height}}}}fl();
return [o,document.documentElement.scrollHeight,document.documentElement.scrollWidth-innerWidth]}"""
NG=[]
def ok(c,m):
  print(('OK ' if c else 'NG ')+m,flush=True)
  if not c:NG.append(m)
def serve(c,slow=False):
  c.route(lambda x:'wg-site-assets/lite-top.js' in x,lambda r:r.fulfill(path='dist/lite-top.js',content_type=JS))
  def h(r):
    f='dist/b/'+r.request.url.split('/b/')[1].split('?')[0]
    if slow and 'woff2' in f:time.sleep(1.2)
    r.fulfill(path=f,headers={'access-control-allow-origin':'*','content-type':'font/woff2' if 'woff2' in f else JS})
  c.route(lambda x:'wg-site-assets/b/top-' in x,h)
  if slow:c._fa=[];c.route(lambda x:'fontawesome-webfont' in x,lambda r:c._fa.append(r))  # アイコンの書体は、画面が出たあとに届かせる（film）
def ctx(b,w,L,slow=False,init=None,sd=True):
  c=b.new_context(viewport={'width':w,'height':850},is_mobile=w<600,has_touch=w<600)
  if init:c.add_init_script(init)
  off(c);pin(c);H=page();n=H.replace('<script id="wgcs-top">',TAG+'<script id="wgcs-top">',1);assert n!=H;t=n if L else H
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
    v=g.evaluate("i=>Math.round(document.getElementById(i).getBoundingClientRect().height)",i);n=n+1 if v==h else 0;h=v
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
    c=ctx(b,w,1,slow,F,sd);g=c.new_page();er=[];g.on('pageerror',lambda x:er.append(str(x)[:80]));go(g,wait_until='domcontentloaded');g.wait_for_timeout(4500 if slow else 7000)
    if slow:[r.continue_() for r in c._fa];g.wait_for_timeout(4500)
    n,f,l=g.evaluate('__n'),g.evaluate('__f'),g.evaluate('window.__wgLiteTop||0');g.evaluate("document.querySelector('h1').style.setProperty('letter-spacing','2px','important')");g.wait_for_timeout(700);d=g.evaluate('__f.length')-len(f);c.close()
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
  c=ctx(b,w,1);g=c.new_page();er=[];g.on('pageerror',lambda x:er.append(str(x)[:80]));go(g);g.wait_for_timeout(6000);l=g.evaluate('window.__wgLiteTop||0');v=g.evaluate("document.documentElement.hasAttribute('data-wglh')||getComputedStyle(document.body).opacity!='1'");x=g.evaluate('document.documentElement.scrollWidth-innerWidth');c.close()
  ok(l==0 and not v and x<=0 and not er,f'今までの方式の幅 {e} {w} 保存方式={l} 隠れたまま={v} はみ出し {x} エラー={er}')
# 不合格の原因を調べるための記録（合否には使わない）：冒頭の区画の部品ごとの高さ・文字の大きさ・書体（IntelのMacのChromiumで、今までの方式の側だけ高さが3〜4px変わるため。2026-12-27）
HERO='''()=>[...document.querySelectorAll('#wgx-hero *')].filter(e=>e.offsetHeight&&!e.closest('svg')).map(e=>{const s=getComputedStyle(e);return e.tagName+'.'+String(e.className).slice(0,30)+' '+Math.round(e.getBoundingClientRect().height*10)/10+' '+s.fontSize+'/'+s.lineHeight+' '+s.fontFamily.slice(0,18)+' '+e.textContent.trim().slice(0,8)})'''
def look1(b,e,w,op,u,B0,last):
  X=[]
  for L in((0,) if B0 else (0,1)):
    c=ctx(b,w,L);g=c.new_page();er=[];g.on('pageerror',lambda x:er.append(str(x)[:80]));go(g,u);g.wait_for_timeout(6000)
    g.add_style_tag(content='.mz-card{content-visibility:visible!important}*{animation:none!important;transition:none!important}');r=g.evaluate(OPS[op]) if OPS.get(op) else ''
    hd=g.evaluate("Math.round(document.getElementById('section-93').getBoundingClientRect().height)") if u!=U else None  # 保存の側が、ヘッダーのすぐ下（本来の位置）に止まっていればよい。今までの方式は、縮む途中で決まって最大22pxずれることがある
    y=g.evaluate("i=>Math.round(document.getElementById(i).getBoundingClientRect().top)",u.split('#')[1]) if u!=U else 0  # ページ内リンクは、行き先の区画が画面のどこに出るかで比べる（ページの高さは今までの方式では開くたびに変わる）
    g.evaluate("async()=>{for(let y=0;y<document.documentElement.scrollHeight;y+=700){scrollTo(0,y);await new Promise(r=>setTimeout(r,120))}scrollTo(0,0)}");g.wait_for_timeout(900);X.append((g.evaluate(JV),r,er,y,g.evaluate('window.__wgLiteTop||0'),g.evaluate(HERO)));c.close()
  A,B=(X[0],B0) if B0 else X;a={x[0]:x[1:] for x in A[0][0]};q={x[0]:x[1:] for x in B[0][0]};see=lambda t:t[2]*t[3]>0
  # 日付の文字の大きさは、今までの方式では開くたびに12pxと13pxが入れ替わることがあるため、カードの日付は位置と大きさ（2pxまで）で比べる
  def dif(k):
    x,y=a[k],q[k]
    if not see(x) and not see(y):return False
    if any(abs(x[i]-y[i])>2 for i in(0,2,3)) or abs(x[1]-y[1])>8:return True
    return x[4]!=y[4] 
  ch=[k for k in a if k in q and dif(k)];mi=[k for k in a if k not in q and see(a[k]) and not k.startswith('SPAN|||')]
  good=B[4]==1 and not ch and not mi and abs(A[0][1]-B[0][1])<=8 and B[0][2]<=0 and A[1]==B[1] and A[2]==B[2] and (abs(A[3]-B[3])<=8 or hd is not None and abs(B[3]-hd)<=2)
  if not good and not last:return B,False
  ok(good,f'見た目 {e} {w} {op}{u[len(U):]} 高さ {A[0][1]}/{B[0][1]} はみ出し {B[0][2]} 比較 {len(a)} 違い {len(ch)} 消えた {mi[:2]} 結果 {A[1]}/{B[1]} 位置 {A[3]}/{B[3]} エラー {B[2]}')
  for k in ch[:5]:print('     ',k[:70],a[k],q[k])
  if not good:print('      冒頭の内訳（今→保存）',[(x,y) for x,y in zip(A[5],B[5]) if x!=y][:8],len(A[5]),len(B[5]))
  return B,True
def func1(b,e,w):
  R=[]
  for L in(0,1):
    c=ctx(b,w,L,init="window.__g=[];window.dataLayer=window.dataLayer||[];const _p=dataLayer.push;dataLayer.push=function(a){try{if(a&&a[0]=='event')__g.push(a[1]+JSON.stringify(a[2]||{}).slice(0,80))}catch(e){}return _p.apply(this,arguments)}")
    g=c.new_page();go(g);g.wait_for_timeout(5500);o={};o['言語']=g.evaluate('document.documentElement.lang')
    if w>=769:g.evaluate('scrollTo(0,1500)');g.wait_for_timeout(900);o['下に進んだときのヘッダーの高さ']=settle(g,'section-93');g.evaluate('scrollTo(0,0)');g.wait_for_timeout(700)
    if w<600:o['メニューの＋']=plus(g);ok(o['メニューの＋'] and o['メニューの＋']==[True,False]*(len(o['メニューの＋'])//2),f'メニューの＋ {e} {w} {"保存" if L else "今"} {o["メニューの＋"]}');g.evaluate('window.__g=[]')
    o['リンク全部']=g.evaluate("(()=>{const l=[...document.querySelectorAll('body a')].map(a=>a.getAttribute('href')+(a.target||''));return l.length+' '+l.join().split('').reduce((h,c)=>(h*33+c.charCodeAt(0))>>>0,5381)})()")
    o['本文']=g.evaluate("(()=>{const t=document.body.innerText.replace(/[\\s\\u2060\\u200b]/g,'');return t.length+' '+t.split('').reduce((h,c)=>(h*33+c.charCodeAt(0))>>>0,5381)})()")
    o['見出し']=g.evaluate("[...document.querySelectorAll('h1,h2,h3')].map(x=>x.tagName+x.textContent.replace(/[\\s\\u2060\\u200b]/g,'')).join()")
    o['画像']=g.evaluate("[...document.images].map(i=>(i.getAttribute('src')||'').slice(-50)+i.alt).join()")
    o['構造化データ']=g.evaluate("[...document.querySelectorAll('script[type=\"application/ld+json\"]')].map(s=>JSON.stringify(JSON.parse(s.textContent)).length).join()")
    v=[]
    for y in(0,500,1500,3000,99999):
      g.evaluate('y=>scrollTo(0,y)',y);g.wait_for_timeout(700);v.append(still(g,"[...document.querySelectorAll('.p-header-nav-floating-btn a,.p-header-nav-floating-btn__top,header a,[id=section-93] a')].map(a=>{const r=a.getBoundingClientRect(),s=getComputedStyle(a);return r.width>0&&r.top<innerHeight&&r.bottom>0&&s.visibility=='visible'&&s.opacity>0?Math.round(r.top):'-'}).join()"))
    o['固定ボタンとヘッダー']=v;g.evaluate("scrollTo(0,0)")
    g.evaluate("document.addEventListener('click',e=>{if(e.target.closest('a'))e.preventDefault()})");c.route(lambda x:True,lambda r:r.fulfill(status=204,body='') if r.request.is_navigation_request() else r.fallback())
    g.evaluate("[...document.querySelectorAll('a[href*=\"/entry\"],a[href*=\"/business\"],a[href*=\"/magazine\"],a[href*=\"/case-study\"],a[href*=\"/member\"]')].forEach(a=>a.click())");g.wait_for_timeout(500);o['計測']=sorted(set(g.evaluate('__g')))
    g.evaluate("scrollTo(0,1800)");g.wait_for_timeout(500);c.unroute_all();off(c);pin(c);c.route(lambda x:x==U,lambda r:r.fulfill(body=page() if not L else page().replace('<script id="wgcs-top">',TAG+'<script id="wgcs-top">',1),content_type='text/html; charset=utf-8'));serve(c);a=U+'faq/';g.route(lambda x:x==a,lambda r:r.fulfill(body='<title>x</title>x',content_type='text/html'));g.goto(a);g.go_back();g.wait_for_timeout(4000);o['戻ったときの位置']=round(g.evaluate('scrollY')/40)
    c.close();R.append(o)
  return R
def func(b,e,w):
  for q in range(3):  # 固定ボタンの出し入れは、検査の機械で動きが始まらない回がある。違ったときだけ両方を測り直し、3回とも違えば不合格
    R=func1(b,e,w)
    if R[0]['固定ボタンとヘッダー']==R[1]['固定ボタンとヘッダー']:break
  for k in R[0]:
    s=k!='戻ったときの位置' and R[0][k]==R[1][k] or k=='戻ったときの位置' and abs(R[0][k]-R[1][k])<=1
    ok(s,f'機能 {e} {w} {k} 今={str(R[0][k])[:200 if s else 900]} 保存={str(R[1][k])[:200 if s else 900]}')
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
      for w in(390,1280):  # ならし運転。起動直後は書体の到着や動きが遅れるので、測る前に1回ずつ開く
        for L in(0,1):c=ctx(b,w,L);g=c.new_page();go(g);g.wait_for_timeout(5000);c.close()
      for w in(390,1280):
        for sl,sd in((0,1),(1,1),(0,0)):film(b,e,w,sl,sd)
        func(b,e,w)
        for op in OPS:look(b,e,w,op)
        look(b,e,w,'',U+'#section-90')
      for w in(360,375,430,480,1180,1440):look(b,e,w,'開いた直後')
      for w in(320,560,820):old(b,e,w)
      if e=='chromium' and sp:speed(b,390,2,2500 if os.environ.get('CI') else 2000);speed(b,1280,1,2000)
      b.close()
  print('不合格',len(NG));sys.exit(1 if NG else 0)
if __name__=='__main__':
  a=sys.argv[1]
  if a=='fetch':fetch()
  if a=='bake':bake(sys.argv[2].split(','))
  if a=='compile':compile_()
  if a=='verify':verify(sys.argv[2].split(','),'--nospeed' not in sys.argv)
