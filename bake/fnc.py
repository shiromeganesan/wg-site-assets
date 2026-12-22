from ph import *
import json
with sync_playwright() as p:
  for eng,w in(('chromium',390),('chromium',1280),('webkit',390)):
    b=getattr(p,eng).launch()
    for L in(0,1):
      c=b.new_context(viewport={'width':w,'height':850},is_mobile=w<600,has_touch=w<600);c.add_init_script("window.__g=[];window.dataLayer=window.dataLayer||[];const _p=dataLayer.push;dataLayer.push=function(a){try{if(a&&a[0]=='event')__g.push(a[1])}catch(e){}return _p.apply(this,arguments)}")
      rt(c,L);n=[]
      def ex(r):
        u=r.request.url
        if 'likeup' in u or 'likedown' in u:n.append(u.split('a=')[1][:8]);r.fulfill(body='{"n":17}',headers={'access-control-allow-origin':'*'})
        else:r.continue_()
      c.route(lambda x:'script.google.com' in x,ex)
      g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:90]));g.goto(U,timeout=90000);g.wait_for_timeout(3500);o={}
      o['lite']=g.evaluate('window.__wgLite||0')
      o['いいね前']=g.evaluate("document.querySelector('.mz-share-top .mz-lc').textContent")
      g.evaluate("document.querySelector('.mz-share-top .mz-lt button').click()");g.wait_for_timeout(500)
      o['いいね後']=g.evaluate("[document.querySelector('.mz-share-top .mz-lc').textContent,document.querySelector('.mz-share-top .mz-lt button').classList.contains('on')]");o['送信']=n[:]
      o['シェア']=g.evaluate("[document.querySelectorAll('.mz-share').length,document.querySelectorAll('.mz-share [data-m]').length]")
      if w<600:
        g.evaluate("document.querySelector('.btn_navigationToggle').click()");g.wait_for_timeout(700);o['メニュー']=g.evaluate("[...document.querySelectorAll('.m_navigationMenu a')].filter(a=>a.getBoundingClientRect().height>0).length");g.evaluate("document.querySelector('.btn_navigationToggle').click()");g.wait_for_timeout(400)
      else:
        g.hover('li.wgdd');g.wait_for_timeout(500);o['メニュー']=g.evaluate("[...document.querySelectorAll('li.wgdd ul a')].filter(a=>a.getBoundingClientRect().height>0&&getComputedStyle(a).visibility!='hidden').length")
      g.evaluate("document.querySelectorAll('.mz-toc a')[4].click()");g.wait_for_timeout(2500);o['目次']=g.evaluate("(()=>{const a=document.querySelectorAll('.mz-toc a')[4];return Math.round(document.getElementById(decodeURIComponent(a.hash.slice(1))).getBoundingClientRect().top)})()")
      g.evaluate("scrollBy(0,-300)");g.wait_for_timeout(700);o['固定バー']=g.evaluate("[document.getElementById('mz-bar').classList.contains('on'),!!document.querySelector('#mz-rail.show,#mz-sbar.show')]")
      o['診断ツール']=g.evaluate("(()=>{const t=document.querySelector('.mz-tool');return t?[t.getAttribute('data-ready'),t.querySelectorAll('button,select,input').length,t.textContent.trim().length]:null})()")
      o['ランキング']=g.evaluate("document.querySelectorAll('.mz-pick li').length");o['職種図鑑']=g.evaluate("document.querySelectorAll('.mz-zk ul a').length")
      g.evaluate("document.querySelector('.mz-midb').addEventListener('click',e=>e.preventDefault());document.querySelector('.mz-midb').click()");g.evaluate("scrollTo(0,document.documentElement.scrollHeight)");g.wait_for_timeout(1500)
      o['計測']=sorted(set(g.evaluate('__g')));print(eng,w,['今','試作'][L],json.dumps(o,ensure_ascii=False),er,flush=True);c.close()
    b.close()
