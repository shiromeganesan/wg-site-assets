import json,re
from playwright.sync_api import sync_playwright
B='https://whiteglasses.co.jp/magazine/'
J="""()=>{const c=new Set,i=new Set,t=new Set,a=new Set;for(const e of document.querySelectorAll('*')){e.classList.forEach(x=>c.add(x));if(e.id)i.add(e.id);t.add(e.localName);for(const n of e.attributes)if(!['class','style','id','d','content','href','src','srcset'].includes(n.name))a.add(n.name+'='+n.value.slice(0,80))}return [[...c],[...i],[...t],[...a]]}"""
S=[set(),set(),set(),set()];js={}
with sync_playwright() as p:
  b=p.chromium.launch();g=b.new_page();g.goto(B+'#all',timeout=90000);g.wait_for_timeout(3000)
  L=g.evaluate("[...new Set([...document.querySelectorAll('.mz-cards a.mz-card')].map(a=>a.href.split('/magazine/')[1]))]");json.dump(L,open('list.json','w'));print(len(L))
  import sys
  for w in(int(sys.argv[1]),):
    c=b.new_context(viewport={'width':w,'height':850},is_mobile=w<600,has_touch=w<600);c.add_init_script("(()=>{const add=DOMTokenList.prototype.add;window.__cl=new Set;DOMTokenList.prototype.add=function(...x){x.forEach(y=>window.__cl.add(y));return add.apply(this,x)}})()")
    c.route(lambda x:any(q in x for q in('google-analytics','googletagmanager','clarity')),lambda r:r.abort())
    for u in L:
      g=c.new_page()
      g.on('response',lambda r:js.setdefault(r.url.split('?')[0],r) if r.request.resource_type=='script' and r.url.split('?')[0] not in js else None)
      try:
        g.goto(B+u,timeout=90000);
        for k in(0,1):
          g.wait_for_timeout(1300)
          for s,v in zip(S,g.evaluate(J)):s.update(v)
          if k==0:g.evaluate("()=>{const m=document.querySelector('.btn_navigationToggle,[class*=navigationToggle]');if(m)m.click();document.querySelectorAll('details').forEach(d=>d.open=true)}")
        S[0].update(g.evaluate("[...window.__cl]"))
        for k,r in js.items():
          if not isinstance(r,str):
            try:js[k]=r.text()
            except Exception:js[k]=''
        inl=g.evaluate("[...document.scripts].filter(s=>!s.src).map(s=>s.textContent).join('\\n')");js['inl'+u]=inl
      except Exception as e:print('ERR',u,str(e)[:100])
      g.close()
    c.close()
tok=set()
for k,v in js.items():
  tok|=set(re.findall(r'[A-Za-z_][\w-]{2,}',v if isinstance(v,str) else ''))
print([ (k[-50:],len(v)) for k,v in js.items() if not k.startswith('inl')])
json.dump({'c':list(S[0]),'i':list(S[1]),'t':list(S[2]),'a':list(S[3]),'js':list(tok)},open('tok%s.json'%sys.argv[1],'w'));print([len(s) for s in S],len(tok))
