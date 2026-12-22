import sys,json
from playwright.sync_api import sync_playwright
B='https://whiteglasses.co.jp/magazine/';W=int(sys.argv[1]);eng=sys.argv[2];L=json.load(open('list.json'));L=L[int(sys.argv[3]):int(sys.argv[4])]
css=open('/home/claude/style.css').read();O=open('/home/claude/wg-site-assets/mz.js').read();N=open(sys.argv[5] if len(sys.argv)>5 else 'mz.new.js').read()
P="display,position,color,backgroundColor,backgroundImage,fontSize,fontWeight,fontFamily,lineHeight,letterSpacing,textAlign,textDecorationLine,opacity,visibility,zIndex,borderTopWidth,borderTopColor,borderBottomWidth,borderRadius,boxShadow,transform,overflowX,listStyleType,cursor,whiteSpace,wordBreak,pointerEvents,objectFit,transitionDuration".split(',')
J="""(P)=>[...document.querySelectorAll('body *')].filter(e=>!/^(SCRIPT|STYLE|LINK|NOSCRIPT|TEMPLATE)$/.test(e.tagName)).map(e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);const b=getComputedStyle(e,'::before'),a=getComputedStyle(e,'::after');return [e.tagName+'.'+(e.getAttribute('class')||'').slice(0,50)+'#'+e.id,Math.round(r.left),Math.round(r.top+scrollY),Math.round(r.width),Math.round(r.height),e.getClientRects().length,P.map(k=>s[k]).join('|')+'|'+b.content+b.display+b.color+'|'+a.content+a.display+a.color]})"""
def cmp(a,b):
  if len(a)!=len(b):return ['要素数%d/%d'%(len(a),len(b))]
  o=[]
  for x,y in zip(a,b):
    if x!=y:
      d=[(x[i],y[i]) for i in range(1,6) if x[i]!=y[i]];p=[(P[i] if i<len(P) else 'pseudo',u,v) for i,(u,v) in enumerate(zip(x[6].split('|'),y[6].split('|'))) if u!=v];o.append((x[0],d,p[:3]))
  return o
TG="()=>{const s=document.getElementById('wg-themelite');if(!s)return 'なし';window.__lite=window.__lite||s.textContent;s.textContent=window.__orig;return 'ok'}"
import re as _re
AB=_re.sub(r"url\((['\"]?)(?!data:|https?:|//)([^'\")]+)\1\)",lambda m:'url("'+__import__('urllib.parse').parse.urljoin('https://assets.peraichi.com/template_root/v2/template_files/css/style.css',m[2])+'")',css)
with sync_playwright() as p:
  b=getattr(p,eng).launch()
  c=b.new_context(viewport={'width':W,'height':850},**({'is_mobile':W<600,'has_touch':W<600}))
  c.add_init_script("addEventListener('DOMContentLoaded',()=>{const s=document.createElement('style');s.textContent='*,*::before,*::after{transition:none!important;animation:none!important}';window.__z=s})")
  c.route(lambda x:any(q in x for q in('google-analytics','googletagmanager','clarity')),lambda r:r.abort())
  c.route(lambda x:'template_files/css/style.css' in x,lambda r:r.fulfill(body=css,content_type='text/css'))
  c.route(lambda x:'wg-site-assets/mz.js' in x,lambda r:r.fulfill(body=N,content_type='application/javascript; charset=utf-8'))
  for u in L:
    g=c.new_page()
    for k in range(3):
      try:g.goto(B+u,timeout=60000);break
      except Exception:pass
    g.wait_for_timeout(3000);res=[];g.evaluate('t=>{window.__orig=t}',AB)
    for st in ((0,1) if W<600 else (0,)):
      if st:
        g.evaluate("()=>{document.getElementById('wg-themelite').textContent=window.__lite;const m=document.querySelector('.btn_navigationToggle');if(m)m.click()}");g.wait_for_timeout(900)
      # freeze: stop observers/timers from touching while toggling
      g.evaluate("()=>{document.head.appendChild(window.__z)}");g.wait_for_timeout(150)
      r=g.evaluate("(P)=>{const S="+J+";const a=S(P);const k=("+TG+")();const b=S(P);return [a,b,k]}",P)
      d=cmp(r[1],r[0]);res.append((len(r[0]),r[2],len(d),d[:3]))
    print('OK' if not any(x[2] for x in res) and all(x[1]=='ok' for x in res) else 'DIFF',W,u,json.dumps(res,ensure_ascii=False)[:700],flush=True);g.close()
