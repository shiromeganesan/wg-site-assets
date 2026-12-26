# 押せるかの検査：ページ内の押せる部品（ボタン・＋・開閉・選択・目次・計算の入力など）を全部、実際に押して、
# 「上に何かがかぶっていないか」「押したあとの変化が、今までの方式と同じか」を見る（2026-12-25 白メガネ社長の指示）
import json,re
FIND="""()=>{window.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(a&&!/^#/.test(a.getAttribute('href')))e.preventDefault()});
const S='button,summary,input,select,textarea,[role=button],[role=tab],[onclick],[aria-expanded],a[href]',L=[];
document.querySelectorAll('body *').forEach(e=>{if(e.closest('svg,iframe')&&e.tagName!='svg')return;const p=e.parentElement;if(!(e.matches(S)||(getComputedStyle(e).cursor=='pointer'&&getComputedStyle(p).cursor!='pointer')))return;if(e.type=='hidden'||e.type=='file')return;L.push(e)});
/* メニューは開くとほかの部品にかぶるので、最後に押す */const hd=e=>!!e.closest('[class*=p-header],[class*=navigation],.wg-hp');L.sort((a,b)=>hd(a)-hd(b));
window.__P=L;const c={};return L.map(e=>{const hr=e.getAttribute('href')||'';if(e.tagName=='A'&&hr&&!/^#/.test(hr)){/* ほかのページへのリンクは、件数や日付で文字が変わるので行き先で見分ける */const t='A|'+hr.slice(0,80);c[t]=(c[t]||0)+1;return t+'#'+c[t]}const t=(e.tagName+(e.type&&e.tagName!='A'?':'+e.type:'')+'|'+(e.id||e.name||'')+'|'+((e.getAttribute('aria-label')||'')+e.textContent).replace(/[\\s\\u200b\\u2060]/g,'').replace(/\\d+$/,'').replace(/[\\d,]*解像度が上がった[\\d,]*/g,'解像度が上がった').slice(0,24)+'|'+(e.getAttribute('href')||'').slice(0,60));c[t]=(c[t]||0)+1;return t+'#'+c[t]})}"""
HIT="""i=>{const e=__P[i];if(!e||!e.isConnected)return ['消えた'];const s=getComputedStyle(e);let r=e.getBoundingClientRect();if(!r.width||!r.height||s.visibility!='visible'||+s.opacity==0||s.pointerEvents=='none')return ['見えない'];document.documentElement.style.scrollBehavior='auto';e.scrollIntoView({block:'center',behavior:'instant'});const R=[...e.getClientRects()].filter(x=>x.width>1&&x.height>1);r=R[0]||e.getBoundingClientRect();const x=r.left+r.width/2,y=r.top+r.height/2;if(x<0||x>innerWidth||y<0||y>innerHeight)return ['画面の外'];const t=document.elementFromPoint(x,y);const ok=t&&(e.contains(t)||t.contains(e)&&getComputedStyle(t).cursor=='pointer'||t.closest('label')&&t.closest('label').contains(e)||e.labels&&[...e.labels].some(l=>l.contains(t)));return [ok?'押せる':'かぶり:'+(t&&t.tagName+'.'+(t.id||t.getAttribute('class')||'').slice(0,30)),x,y,e.tagName,e.type||'',e.tagName=='A'&&!/^#/.test(e.getAttribute('href')||'#')]}"""
SIG="""()=>{let v=0,t='';const w=document.createTreeWalker(document.body,4);let n;while(n=w.nextNode()){const e=n.parentElement;if(/^(SCRIPT|STYLE|NOSCRIPT)$/.test(e.tagName)||e.closest('#mz-toast,[class*="mz-lc"],[class*="mz-like"],[id*="mz-like"],[class*=toast]')||!e.offsetParent&&getComputedStyle(e).position!='fixed')continue;const r=e.getBoundingClientRect();if(!r.height||getComputedStyle(e).visibility!='visible')continue;t+=n.data.replace(/[\\s\\u200b\\u2060]/g,'')}
const f=[...document.querySelectorAll('input,select,textarea,details,[aria-expanded],[aria-pressed],[aria-selected]')].map(e=>(e.type=='checkbox'||e.type=='radio'?e.checked:e.value||'')+(e.open?'開':'')+(e.getAttribute('aria-expanded')||'')+(e.getAttribute('aria-pressed')||'')+(e.getAttribute('aria-selected')||'')).join();
return [t,f,location.hash]}"""
def df(a,b):
  if a==b:return ''
  if a[0]!=b[0]:
    i=next((i for i,(x,y) in enumerate(zip(a[0],b[0])) if x!=y),min(len(a[0]),len(b[0])));return '文字:'+b[0][i:i+24]+'|%d'%len(b[0])
  return '状態' if a[1]!=b[1] else 'リンク先へ'
# 動きが止まるまで待ってから読む（最長2.4秒）
def rest(g):
  a=None
  for _ in range(12):
    b=g.evaluate(SIG)
    if b==a:break
    a=b;g.wait_for_timeout(200)
  return b
# 押しても外へは何も送らない（いいね・閲覧数・送信を本番に残さない）。GASは書き込みもGETで受けるため、件数と順位の読み取り以外は止める（2026-12-25、検査のクリックでいいねが6件増えたため）
def guard(c):
  def h(r):
    u=r.request.url
    if r.request.method!='GET' or re.search(r'firestore|firebaseio|supabase|workers\.dev',u):return r.abort()
    if 'script.google' in u and not re.search(r'[?&]a=(like|likes|rank|bizform|recform|csform|entform)(&|$)',u):
      return r.fulfill(body='{"ok":true,"n":17}',content_type='application/json',headers={'access-control-allow-origin':'*'}) if re.search(r'a=like(up|down)',u) else r.abort()
    r.fallback()
  c.route(lambda u:True,h)
def run(g,mobile,skip=''):
  """g：読み込みと整形が終わったページ。戻り値 {部品:[押せるか, 押したあとの変化]}"""
  guard(g)
  o={}
  # 下の固定ボタン：途中では出ていて、フッターまで来たら隠れるか
  for y in(1500,999999):
    g.evaluate('y=>scrollTo({top:y,behavior:"instant"})',y);g.wait_for_timeout(1300);o['固定ボタン %d'%y]=[g.evaluate("[...document.querySelectorAll('.p-header-nav-floating-btn a[href*=entry],.p-header-nav-floating-btn a[href*=business]')].map(a=>{let o=1;for(let e=a;e;e=e.parentElement)o*=+getComputedStyle(e).opacity;const r=a.getBoundingClientRect();return r.height&&o>.5&&r.top<innerHeight&&r.bottom>0?'出ている':'出ていない'}).join()"),'']
  g.evaluate('scrollTo(0,0)');g.wait_for_timeout(500)
  for i,k in enumerate(g.evaluate(FIND)):
    if skip and re.search(skip,k):continue
    h=g.evaluate(HIT,i)
    if h[0]!='押せる':o[k]=[h[0],''];continue
    if h[5]:o[k]=[h[0],'リンク'];continue
    a=rest(g)
    try:
      if h[3]=='SELECT':g.evaluate("i=>{const e=__P[i];e.selectedIndex=Math.min(e.options.length-1,e.selectedIndex+1);['input','change'].forEach(n=>e.dispatchEvent(new Event(n,{bubbles:true})))}",i)
      elif h[4]=='range':g.evaluate("i=>{const e=__P[i];e.stepUp(3);['input','change'].forEach(n=>e.dispatchEvent(new Event(n,{bubbles:true})))}",i)
      elif h[4] in('text','number','tel','email','textarea'):g.evaluate("i=>{const e=__P[i];e.value=e.type=='number'||/数|年|万/.test(e.placeholder)?'500':'テスト';['input','change'].forEach(n=>e.dispatchEvent(new Event(n,{bubbles:true})))}",i)
      elif mobile:g.touchscreen.tap(h[1],h[2])
      else:g.mouse.click(h[1],h[2])
    except Exception as x:o[k]=['失敗 '+str(x)[:60],''];continue
    g.wait_for_timeout(250);b=rest(g)
    if h[3]=='A' and '|#' in k:  # ページ内リンクは、行き先が画面の上から何段目に来たかで比べる
      Y="i=>{const e=__P[i],t=document.getElementById(decodeURIComponent((e.getAttribute('href')||'').slice(1)));return t?Math.round(t.getBoundingClientRect().top):null}";y=n=0
      for _ in range(40):  # なめらかに動くので、止まるまで待つ（最長8秒）
        z=g.evaluate(Y,i);n=n+1 if z==y else 0;y=z
        if n>=3:break
        g.wait_for_timeout(200)
      o[k]=[h[0],'行き先',y];continue
    o[k]=[h[0],df(a,b)]
  return o
# 今までの方式(A)と保存方式(B)の食い違い
def diff(A,B):
  D=[]
  # 数字の桁やお礼の表示が消えただけの差は違いに数えない：出てきた文字が同じで長さがほぼ同じなら一致、後ろの文字が消えただけなら変化なしとみなす
  def nz(v):
    if v and isinstance(v[1],str) and v[1].startswith('文字:|'):return [v[0],'']+v[2:]
    return v
  def near(a,b):
    if not(a and b and a[0]==b[0] and str(a[1]).startswith('文字:') and str(b[1]).startswith('文字:')):return False
    (s,m),(u,n)=a[1].rsplit('|',1),b[1].rsplit('|',1);return s==u and abs(int(m)-int(n))<=max(15,int(m)//100)
  for k in {**A,**B}:
    a,b=nz(A.get(k)),nz(B.get(k))
    if near(a,b):continue
    # 「目次へ戻る」は、今までの方式でも処理の先着順で止まる位置が2通りある（ヘッダー直下の約67pxと、余白つきの約180〜240px）。どちらも目次が見える位置なので合格
    if '目次へ戻る' in k and a and b and a[0]==b[0] and len(a)==len(b)==3 and all(x[2] is not None and 40<=x[2]<=260 for x in(a,b)):continue
    if a and b and {a[0],b[0]}<={'消えた','見えない'}:continue
    if (a or b)[0] in('消えた','見えない') and not(a and b):continue
    if k.startswith('A|') and not k.startswith('A||') and not(a and b):continue
    if a and b and len(a)==len(b)==3 and a[0]==b[0] and None not in(a[2],b[2]) and abs(a[2]-b[2])<=60:continue
    # 下の固定ボタンの出し入れは、上の「固定ボタン」の項目で位置を決めて確かめている。ここでは押す順番で変わるので、見えない側があれば数えない
    if k.startswith('A|') and (re.search(r'/(entry|business)/?[#?]?[^|]*#\d+$',k) or '採用について相談する|#section-' in k) and a and b and '見えない' in(a[0],b[0]):continue
    if a!=b:D.append([k,a,b])
  return D

# 何度か測って、毎回違った部品だけを不合格にする（開くタイミングによる揺れを除く）。once(L) は {部品:[…]} とエラーを返す関数
def check(once,n=3):
  K=None
  for q in range(n):
    (A,ea),(B,eb)=once(0),once(1);D={d[0]:d for d in diff(A,B)};K=D if K is None else {k:D[k] for k in K if k in D};er=[x for x in eb if x not in ea]
    if not K and not er:break
  P=[k for k,x in B.items() if x[0]=='押せる' and x[1]!='リンク'];return list(K.values()),er,len(B),len(P),sum(1 for k in P if B[k][1]),[k for k,x in B.items() if x[0].startswith('かぶり')]
