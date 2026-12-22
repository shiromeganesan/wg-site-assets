import sys,json
from ph import *
F="""(()=>{let H=document.documentElement;window.__f=[];window.__n=0;let last=null,t0=0;
const vis=()=>!(H.hasAttribute('data-wgfhold')||H.classList.contains('wg-fhold')||H.hasAttribute('data-wglh')||H.classList.contains('wg-hold'));
const snap=()=>{const o={};let i=0;for(const e of document.querySelectorAll('body *')){if(/^(SCRIPT|STYLE|LINK|NOSCRIPT|BR|WBR|IFRAME)$/.test(e.tagName)||e.closest('svg,#mz-bar,#mz-rail,#mz-sbar,#mz-toast'))continue;const r=e.getBoundingClientRect();if(!r.width||r.top>innerHeight*3)continue;if(e.children.length&&!e.firstChild.data)continue;const s=getComputedStyle(e);let v=[r.left,r.top+scrollY,r.width,r.height].map(Math.round).join()+'|'+s.color+s.fontWeight+s.fontFamily.slice(0,20)+s.opacity+s.visibility;if(e.classList.contains('mz-lc'))v='n'+(e.textContent?1:0);o[e.tagName+'.'+(e.getAttribute('class')||'').slice(0,24)+'|'+e.textContent.trim().slice(0,14)+'#'+(i++)]=v}return o};
const go=()=>{H=document.documentElement;if(H&&document.body&&vis()&&document.readyState!='loading'){if(!t0)t0=performance.now();const n=snap();if(last){const d=[];for(const k in n)if(k in last){if(last[k]!==n[k])d.push([k,last[k],n[k]])}else d.push([k,'','new']);if(d.length)__f.push([Math.round(performance.now()-t0),d.length,d.slice(0,3)])}last=n;window.__n++}requestAnimationFrame(go)};requestAnimationFrame(go)})()"""
with sync_playwright() as p:
  for eng in('chromium','webkit'):
    b=getattr(p,eng).launch()
    for w in(390,1280):
      for L,slow in((1,0),(1,1)):
        for rep in range(2 if not slow else 1):
          c=b.new_context(viewport={'width':w,'height':850},is_mobile=w<600,has_touch=w<600);c.add_init_script(F);rt(c,L)
          if slow:
            import time
            c.route(lambda x:'.woff2?' in x and 'wg-site' in x,lambda r:(time.sleep(4),r.fulfill(path='dist/b/'+r.request.url.split('/b/')[1].split('?')[0],headers={'access-control-allow-origin':'*'})))
          g=c.new_page();g.goto(U,timeout=90000,wait_until='domcontentloaded');g.wait_for_timeout(9000 if slow else 6000);n0=g.evaluate('__n');f=g.evaluate('__f');g.evaluate("document.querySelector('h1').style.setProperty('letter-spacing','2px','important')");g.wait_for_timeout(600);print('  コマ数',n0,'わざと変えた検知',g.evaluate('__f.length')-len(f),end=' ')
          print(eng,w,['今','試作'][L],'書体4秒遅れ' if slow else '','表示後の変化',len(f),json.dumps(f[:4],ensure_ascii=False)[:420],flush=True);c.close()
    b.close()
