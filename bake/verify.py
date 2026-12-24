# 使い方: python3 verify.py <slug> [--live]   1つでもNGなら終了コード1（差し替えない）
import sys,json,re,time,statistics as S
from common import *
import press
from playwright.sync_api import sync_playwright
slug=sys.argv[1];LIVE='--live' in sys.argv;U=SITE+slug+'/';NG=[]
F="""(()=>{let H=document.documentElement;window.__f=[];window.__n=0;let last=null,t0=0;
const vis=()=>!(H.hasAttribute('data-wgfhold')||H.classList.contains('wg-fhold')||H.hasAttribute('data-wglh')||H.classList.contains('wg-hold'));
const snap=()=>{const o={};let i=0;for(const e of document.querySelectorAll('body *')){if(/^(SCRIPT|STYLE|LINK|NOSCRIPT|BR|WBR|IFRAME)$/.test(e.tagName)||e.closest('svg,#mz-bar,#mz-rail,#mz-sbar,#mz-toast'))continue;const r=e.getBoundingClientRect();if(!r.width||r.top>innerHeight*3)continue;if(e.children.length&&!e.firstChild.data)continue;const s=getComputedStyle(e);let v=[r.left,r.top+scrollY,r.width,r.height].map(Math.round).join()+'|'+s.color+s.fontWeight+s.fontFamily.slice(0,20)+s.opacity+s.visibility+s.letterSpacing+s.fontSize;if(e.classList.contains('mz-lc'))v='n'+(e.textContent?1:0);o[e.tagName+'.'+(e.getAttribute('class')||'').slice(0,24)+'|'+e.textContent.trim().slice(0,14)+'#'+(i++)]=v}return o};
const go=()=>{H=document.documentElement;if(H&&document.body&&vis()&&document.readyState!='loading'){if(!t0)t0=performance.now();const n=snap();if(last){const d=[];for(const k in n)if(k in last){if(last[k]!==n[k])d.push([k,last[k],n[k]])}else d.push([k,'','new']);if(d.length)__f.push([Math.round(performance.now()-t0),d.length,d.slice(0,3)])}last=n;window.__n++}requestAnimationFrame(go)};requestAnimationFrame(go)})()"""
I="""(()=>{const go=()=>{const d=document.documentElement;if(!d)return setTimeout(go,0);let h=0;const on=()=>d.hasAttribute('data-wgfhold')||d.classList.contains('wg-fhold')||d.hasAttribute('data-wglh')||d.classList.contains('wg-hold');new MutationObserver(()=>{if(on())h=1;else if(h&&!window.__v)window.__v=performance.now()}).observe(d,{attributes:true})};go()})()"""
J="""()=>{const o=[];const cnt={};for(const e of document.querySelectorAll('body *')){if(/^(SCRIPT|STYLE|LINK|NOSCRIPT|WBR|BR|IFRAME|MZ-K)$/.test(e.tagName)||e.closest('svg')||e.closest('.mz-pick'))continue;if(e.closest('span')&&e.tagName=='SPAN'&&!/mz-|ig-/.test(e.className))continue;const t=e.textContent.replace(/[\\s\\u200b\\u2060]/g,'').slice(0,60);const k=e.tagName+'|'+(e.id||'')+'|'+t;cnt[k]=(cnt[k]||0)+1;const r=e.getBoundingClientRect(),s=getComputedStyle(e);o.push([k+'#'+cnt[k],[Math.round(r.left),Math.round(r.top+scrollY),Math.round(r.width),Math.round(r.height)],[s.color,s.backgroundColor,s.fontSize,s.fontWeight,s.fontFamily.slice(0,40),s.lineHeight,s.display,s.textAlign,s.letterSpacing,s.borderTopWidth,s.borderRadius,s.visibility,s.opacity].join('|')])}return [o,document.documentElement.scrollHeight,document.documentElement.scrollWidth-innerWidth]}"""
SC="async()=>{for(let y=0;y<document.documentElement.scrollHeight;y+=600){scrollTo(0,y);await new Promise(r=>setTimeout(r,330))}scrollTo(0,0)}"
def ok(c,m):
  print(('OK ' if c else 'NG ')+m,flush=True)
  if not c:NG.append(m)
def ctx(b,w,L,slow=False,init=None):
  c=b.new_context(viewport={'width':w,'height':850},is_mobile=w<600,has_touch=w<600)
  if init:c.add_init_script(init)
  rt(c,bool(L),not LIVE,slow)
  if not LIVE:
    # 検査中に本番の共通ファイルが変わっても影響を受けないよう、この回で保存したときの版を両方で使う
    def pin(f,ty):
      q=os.path.join(ROOT,f)
      if os.path.exists(q):c.route(lambda x:'wg-site-assets/'+f in x and not(f=='mz.js' and '?d=' in x),lambda r:r.fulfill(path=q,content_type=ty,headers={'access-control-allow-origin':'*'}))
    for f,ty in(('mz.js',JS),('mz.css','text/css'),('site-font.js',JS),('rail.js',JS),('rail.html','text/html')):pin(f,ty)
  return c
def go(g,**k):
  for i in range(3):
    try:g.goto(U,timeout=60000,**k);return
    except Exception as e:
      if i==2:raise
def film(b,eng,w,slow):
  c=ctx(b,w,1,slow,F);g=c.new_page();go(g,wait_until='domcontentloaded');g.wait_for_timeout(9000 if slow else 6000)
  n,f,lite=g.evaluate('__n'),g.evaluate('__f'),g.evaluate('window.__wgLite||0')
  g.evaluate("document.querySelector('h1').style.setProperty('letter-spacing','2px','important')");g.wait_for_timeout(700);d=g.evaluate('__f.length')-len(f);c.close()
  ok(lite==1 and n>30 and d>0 and not f,f'ちらつき {eng} {w} {"書体遅れ" if slow else ""} 保存方式={lite} コマ={n} 検知={d} 変化={json.dumps(f[:2],ensure_ascii=False)[:300]}')
def func(b,eng,w):
  R=[]
  for L in(0,1):
    c=ctx(b,w,L,init="window.__g=[];window.dataLayer=window.dataLayer||[];const _p=dataLayer.push;dataLayer.push=function(a){try{if(a&&a[0]=='event')__g.push(a[1])}catch(e){}return _p.apply(this,arguments)}");n=[]
    def ex(r):
      u=r.request.url
      if 'likeup' in u or 'likedown' in u:n.append('up' if 'likeup' in u else 'down');r.fulfill(body='{"n":17}',headers={'access-control-allow-origin':'*'})
      else:r.continue_()
    c.route(lambda x:'script.google.com' in x,ex)
    g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:90]));go(g);g.wait_for_timeout(3500);o={}
    try:g.wait_for_function("Number((document.querySelector('.mz-share-top .mz-lc')||{}).textContent)>0",timeout=12000)  # 件数の通信が遅いときに、比べる相手側だけ欠けるのを防ぐ
    except Exception:pass
    a=g.evaluate("Number(document.querySelector('.mz-share-top .mz-lc').textContent)||0");g.evaluate("document.querySelector('.mz-share-top .mz-lt button').click()");g.wait_for_timeout(500)
    o['いいね']=[g.evaluate("document.querySelector('.mz-share-top .mz-lt button').classList.contains('on')"),n[:],a>0]
    o['言語']=g.evaluate('document.documentElement.lang')
    o['シェア']=g.evaluate("[document.querySelectorAll('.mz-share').length,document.querySelectorAll('.mz-share [data-m]').length]")
    if w<600:
      g.evaluate("document.querySelector('.btn_navigationToggle').click()");g.wait_for_timeout(700);o['メニュー']=g.evaluate("[...document.querySelectorAll('.m_navigationMenu a')].filter(a=>a.getBoundingClientRect().height>0).length");g.evaluate("document.querySelector('.btn_navigationToggle').click()");g.wait_for_timeout(400);o['メニューの＋']=plus(g);ok(o['メニューの＋'] and o['メニューの＋']==[True,False]*(len(o['メニューの＋'])//2),f'メニューの＋ {eng} {w} {"保存" if L else "今"} {o["メニューの＋"]}')
    else:
      g.hover('li.wgdd');g.wait_for_timeout(500);o['メニュー']=g.evaluate("[...document.querySelectorAll('li.wgdd ul a')].filter(a=>a.getBoundingClientRect().height>0&&getComputedStyle(a).visibility!='hidden').length")
    g.evaluate("document.querySelectorAll('.mz-toc a')[3].click()");g.wait_for_timeout(3000);o['目次']=round(g.evaluate("(()=>{const a=document.querySelectorAll('.mz-toc a')[3];return document.getElementById(decodeURIComponent(a.hash.slice(1))).getBoundingClientRect().top})()")/6)
    g.evaluate("scrollBy(0,-300)");g.wait_for_timeout(700);o['上部の帯']=g.evaluate("[document.getElementById('mz-bar').classList.contains('on'),!!document.querySelector('#mz-rail.show,#mz-sbar.show')]")
    if w>600:g.evaluate("scrollBy(0,300)");g.wait_for_timeout(700)
    o['下に進んだときの帯とヘッダーの高さ']=g.evaluate("[document.getElementById('mz-bar').classList.contains('on'),Math.round(document.getElementById('section-27').getBoundingClientRect().height)]")
    o['自己診断']=g.evaluate("[...document.querySelectorAll('.mz-tool')].map(t=>[t.getAttribute('data-ready'),t.querySelectorAll('button,select,input').length])")
    o['自己診断を押す']=g.evaluate("""async()=>{const o=[],z=x=>x.replace(/[\\s\\u200b\\u2060]/g,'');for(const t of document.querySelectorAll('.mz-tool')){for(const q of t.querySelectorAll('.mzt-opts')){const b=q.querySelectorAll('button')[1];b.click();await new Promise(r=>setTimeout(r,200));o.push(b.getAttribute('aria-pressed'),q.querySelectorAll('[aria-pressed=true]').length)}const i=t.querySelector('.mzt-in');if(i){i.value='700';i.dispatchEvent(new Event('input',{bubbles:true}));await new Promise(r=>setTimeout(r,200))}o.push(z(t.querySelector('.mzt-out').textContent))}return o}""")  # 個数だけでなく、実際に押して結果が変わるかまで見る（2026-12-24：保存方式で押せなくなっていたのを見落としたため追加）
    ok(all(x=='true' for x in o['自己診断を押す'] if x in('true','false')),f'自己診断のボタン {eng} {w} {"保存" if L else "今"}')
    o['4択']=g.evaluate("(()=>{const b=document.querySelectorAll('.mz-midc button');if(b[1])b[1].click();return [b.length,b[1]?b[1].getAttribute('aria-pressed'):null,(document.querySelector('.mz-midx .on')||{}).textContent]})()")
    g.evaluate("(()=>{const m=document.querySelector('.mz-midb');if(m){m.addEventListener('click',e=>e.preventDefault());m.click()}})()");g.evaluate("scrollTo(0,document.documentElement.scrollHeight)");g.wait_for_timeout(1500);o['計測']=sorted(set(g.evaluate('__g')));o['エラー']=er;c.close();R.append(o)
  for k in R[0]:ok(R[0][k]==R[1][k],f'機能 {eng} {w} {k} 今={R[0][k]} 保存={R[1][k]}')
# 押せる部品を全部押して、今までの方式と同じ反応か（bake/press.py。2026-12-25 白メガネ社長の指示）
def pushes(b,eng,w):
  def once(L):
    c=ctx(b,w,L);press.guard(c);g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:90]));go(g);g.wait_for_timeout(5000);r=press.run(g,w<600);c.close();return r,er
  D,er,n,m,v,kb=press.check(once)
  ok(not D and not er and n>50 and m>5,f'押せるか {eng} {w} 部品 {n} 押した {m} 変化あり {v} かぶり {kb[:4]} 違い {json.dumps(D[:5],ensure_ascii=False)[:900]} エラー {er}')
def look(b,eng,w,again=True):
  X=[]
  for L in(0,1):
    c=ctx(b,w,L);g=c.new_page();go(g);g.wait_for_timeout(2500);g.evaluate(SC);g.wait_for_timeout(1500);X.append(g.evaluate(J));c.close()
  # いいねの件数は、検査中に読者が押すと変わる。件数だけの違いは見た目の不合格にしない（2026-12-25）
  nk=lambda k:re.sub(r'\d+(?=解像度が上がった)','',k)
  a={nk(k):(r,s) for k,r,s in X[0][0]};n={nk(k):(r,s) for k,r,s in X[1][0]};mis=[k for k in a if k not in n];ch=[]
  for k in a:
    if k in n and (a[k][0][2] or n[k][0][2]) and not k.startswith(('DIV||[data','DIV||@imp','ARTICLE','DIV|section')):
      if any(abs(a[k][0][i]-n[k][0][i])>2 for i in(0,2,3)) or a[k][1]!=n[k][1]:ch.append((k[:60],a[k][0],n[k][0],[(x,y) for x,y in zip(a[k][1].split('|'),n[k][1].split('|')) if x!=y][:3]))
  if again and not(abs(X[0][1]-X[1][1])<=130 and X[1][2]<=0 and len(mis)<=3 and len(ch)<=25) and any('アクセスランキング' in k or 'mz-rk' in k for k in mis):
    print('  ランキングの並びの取得時期が違うため、見た目だけ比べ直す',mis[:2]);return look(b,eng,w,False)
  ok(abs(X[0][1]-X[1][1])<=130 and X[1][2]<=0 and len(mis)<=3 and len(ch)<=25,f'見た目 {eng} {w} 高さ {X[0][1]}/{X[1][1]} はみ出し {X[1][2]} 比較 {len(a)} 消えた {mis[:3]} 違い {len(ch)}')
  for x in ch[:6]:print('     ',x)
def meas(b,w,th):
  R={0:[],1:[]}
  for i in range(5):
    for L in(0,1):
      c=ctx(b,w,L,init=I);g=c.new_page();d=c.new_cdp_session(g);d.send('Emulation.setCPUThrottlingRate',{'rate':th});go(g);g.wait_for_timeout(3500);R[L].append(g.evaluate("(window.__v||99999)-performance.getEntriesByType('navigation')[0].responseEnd"));c.close()
  return S.median(R[0]),S.median(R[1])
def speed(b,w,th,lim):  # 検査の機械がたまたま遅い回があるため、上限を超えたら間をあけて測り直す（3回とも超えたら不合格。2026-12-24）
  for k in range(3):
    o,n=meas(b,w,th)
    if (n<=lim and n<o) or k==2:break
    print(f'  速さ {w} {k+1}回目 今 {o:.0f}ms 保存 {n:.0f}ms（上限 {lim}ms）のため、測り直す',flush=True);time.sleep(WAIT)
  ok(n<=lim and n<o,f'速さ {w} 今 {o:.0f}ms 保存 {n:.0f}ms（上限 {lim}ms）'+(f' {k+1}回目' if k else ''))
WAIT=60
with sync_playwright() as p:
  for eng in os.environ.get('ENG','chromium,webkit').split(','):
    b=getattr(p,eng).launch()
    for w in(390,1280):
      film(b,eng,w,False)
      if not LIVE:film(b,eng,w,True)
      func(b,eng,w);pushes(b,eng,w);look(b,eng,w)
    if eng=='chromium':speed(b,390,2,2000);speed(b,1280,1,2000)
    b.close()
print('結果','NG %d件'%len(NG) if NG else 'すべてOK');sys.exit(1 if NG else 0)
