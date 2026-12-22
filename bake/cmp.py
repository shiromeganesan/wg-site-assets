import sys,json
from ph import *
J="""()=>{const o=[];const cnt={};for(const e of document.querySelectorAll('body *')){if(/^(SCRIPT|STYLE|LINK|NOSCRIPT|WBR|BR|IFRAME|MZ-K)$/.test(e.tagName)||e.closest('svg')||e.closest('.mz-pick'))continue;if(e.closest('span')&&e.tagName=='SPAN'&&!/mz-|ig-/.test(e.className))continue;const t=e.textContent.replace(/[\\s\\u200b\\u2060]/g,'').slice(0,60);const k=e.tagName+'|'+(e.id||'')+'|'+t;cnt[k]=(cnt[k]||0)+1;const r=e.getBoundingClientRect(),s=getComputedStyle(e);o.push([k+'#'+cnt[k],[Math.round(r.left),Math.round(r.top+scrollY),Math.round(r.width),Math.round(r.height)],[s.color,s.backgroundColor,s.fontSize,s.fontWeight,s.fontFamily.slice(0,40),s.lineHeight,s.display,s.textAlign,s.letterSpacing,s.borderTopWidth,s.borderRadius,s.visibility,s.opacity].join('|')])}return [o,document.documentElement.scrollHeight,document.documentElement.scrollWidth-innerWidth]}"""
SC="async()=>{for(let y=0;y<document.documentElement.scrollHeight;y+=600){scrollTo(0,y);await new Promise(r=>setTimeout(r,330))}scrollTo(0,0)}"
eng=sys.argv[1]
with sync_playwright() as p:
  b=getattr(p,eng).launch()
  for w in map(int,sys.argv[2].split(',')):
    X=[]
    for L in(0,1):
      c=b.new_context(viewport={'width':w,'height':850},is_mobile=w<600,has_touch=w<600);rt(c,L);g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:100]));g.goto(U,timeout=90000);g.wait_for_timeout(2500);g.evaluate(SC);g.wait_for_timeout(1500);X.append(g.evaluate(J));(w>330 and g.screenshot(path=f'full_{eng}_{w}_{L}.png',full_page=True));c.close()
    a={k:(r,s) for k,r,s in X[0][0]};n={k:(r,s) for k,r,s in X[1][0]}
    mis=[k for k in a if k not in n];add=[k for k in n if k not in a];prev=0;ch=[]
    for k in a:
      if k in n:
        A,N=a[k],n[k];dy=N[0][1]-A[0][1]
        geo=[A[0][0]-N[0][0],A[0][2]-N[0][2],A[0][3]-N[0][3]]
        if (any(abs(x)>1 for x in geo) or A[1]!=N[1]) and (A[0][2] or N[0][2]) and not k.startswith(('DIV||[data','DIV||@imp','ARTICLE','DIV|section')):ch.append((k[:70],A[0],N[0],[(x,y) for x,y in zip(A[1].split('|'),N[1].split('|')) if x!=y][:4]))
    print(eng,w,'高さ',X[0][1],X[1][1],'はみ出し',X[0][2],X[1][2],'比較',len(a),'消えた',len(mis),mis[:3],'増えた',len(add),add[:3],'違い',len(ch),'err',er);[print('    ',x) for x in ch[:9]]
