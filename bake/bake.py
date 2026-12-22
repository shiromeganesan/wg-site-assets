# 使い方: python3 bake.py slug
import json,re,sys,subprocess,os,base64
from playwright.sync_api import sync_playwright
slug=sys.argv[1];U=f'https://whiteglasses.co.jp/magazine/{slug}/'
os.makedirs('out',exist_ok=True)
WID='.mz-mid,.mz-like,.mz-share,.mz-lt,.mz-lth,#mz-rail,#mz-sbar,#mz-bar,#mz-toast'
HASH="""window.__h=()=>{let h=5381;const w=document.createTreeWalker(document.getElementById('section-8'),4);let n,l=0;while(n=w.nextNode()){if(/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName))continue;const s=n.data.replace(/[\\s\\u200b\\u2060\\u00ad]/g,'');for(let i=0;i<s.length;i++){h=(h*33^s.charCodeAt(i))>>>0;l++}}return h+'-'+l}"""
SNAP="""(WID)=>{const D=document,html=D.documentElement;
const sig=[];const cnt={};const S8=D.getElementById('section-8');
const strip=x=>x.replace(/[\\s\\u200b\\u2060]/g,'');
// align guard rules
const ag=(D.getElementById('wg-align-guard')||{}).textContent||'';const rules={};ag.replace(/\\[data-wgid="(\\d+)"\\]\\[data-wgid="\\d+"\\]\\{([^}]*)\\}/g,(m,i,b)=>rules[i]=b);
S8.querySelectorAll('*').forEach(e=>{if(e.closest(WID))return;if(!/^(P|LI|FIGCAPTION|DD|DT|SPAN|DIV|H3|H4|TD|TH)$/.test(e.tagName))return;const t=strip(e.textContent);if(t.length<6||t.length>300)return;const k=e.tagName+'|'+t+'|'+(e.getAttribute('class')||'').split(/\\s+/).filter(x=>/^(mz-|ig-)/.test(x)).join('.');cnt[k]=(cnt[k]||0)+1;const id=e.dataset.wgid;if(id&&rules[id])sig.push([k+'#'+cnt[k],rules[id]])});
const secs={};const c=D.body.cloneNode(true);
c.querySelectorAll('script:not([type="application/ld+json"]):not([type="text/x-template"])').forEach(x=>x.remove());
[...c.children].forEach(s=>{if(!/^section-/.test(s.id))return;const k0={};s.querySelectorAll('*').forEach(e=>{e.removeAttribute('data-wgag');e.removeAttribute('data-wgid')});
 if(s.id=='section-8'){const K={};s.querySelectorAll('*').forEach(e=>{if(e.closest(WID))return;if(!/^(P|LI|FIGCAPTION|DD|DT|SPAN|DIV|H3|H4|TD|TH)$/.test(e.tagName))return;const t=strip(e.textContent);if(t.length<6||t.length>300)return;const k=e.tagName+'|'+t+'|'+(e.getAttribute('class')||'').split(/\\s+/).filter(x=>/^(mz-|ig-)/.test(x)).join('.');K[k]=(K[k]||0)+1;e.setAttribute('data-bk',k+'#'+K[k])})}
 s.querySelectorAll(WID).forEach(x=>x.remove());secs[s.id]={a:[...s.attributes].map(x=>[x.name,x.value]),h:s.innerHTML}});
const st=[...D.head.querySelectorAll('style'),...[...D.body.children].filter(x=>x.tagName=='STYLE')].map(x=>[x.id,x.textContent]);
return {secs,st,sig,html:html.className,body:[...D.body.attributes].map(x=>[x.name,x.value]),chars:[...new Set([...D.body.innerText+D.title])].join('')}}"""
WS={'sp':[320,340,360,375,390,402,412,430,480,560],'pc':[1024,1100,1280]}
R={}
with sync_playwright() as p:
  b=p.chromium.launch();c=b.new_context(java_script_enabled=False);g=c.new_page();r=g.goto(U,timeout=90000);src=r.text()
  h=g.evaluate("()=>{"+HASH+";return window.__h()}");srcst=g.evaluate("[...document.querySelectorAll('style')].map(x=>x.id+'|'+x.textContent)");b.close();print('hash',h)
  for eng,nm in(('chromium','c'),('webkit','w')):
    b=getattr(p,eng).launch()
    for k in('sp','pc'):
      base=390 if k=='sp' else 1280;S=None;sg={}
      for w in [base]+[x for x in WS[k] if x!=base]:
        for tr in range(3):
          c=b.new_context(viewport={'width':w,'height':850},is_mobile=k=='sp',has_touch=k=='sp')
          c.route(lambda x:any(q in x for q in('google-analytics','googletagmanager','clarity')),lambda r:r.abort())
          g=c.new_page()
          try:
            g.goto(U,timeout=60000);g.wait_for_timeout(2500)
            g.evaluate("async()=>{for(let y=0;y<document.documentElement.scrollHeight;y+=600){scrollTo(0,y);await new Promise(r=>setTimeout(r,330))}scrollTo(0,0)}");g.wait_for_timeout(1500)
            v=g.evaluate(SNAP,WID);break
          except Exception as e:print('retry',w,str(e)[:80])
          finally:c.close()
        if w==base:S=v
        sg[w]=dict((a,b_) for a,b_ in v['sig'])
      R[nm+'-'+k]=(S,sg);print(nm,k,'rules',{w:len(x) for w,x in sg.items()},flush=True)
    b.close()
json.dump({'hash':h,'srcst':srcst,'R':R},open(f'out/{slug}.raw.json','w'),ensure_ascii=False)
