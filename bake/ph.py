import sys,statistics as S,os
from playwright.sync_api import sync_playwright
U='https://whiteglasses.co.jp/magazine/marketer-salary/'
I="""(()=>{const go=()=>{const d=document.documentElement;if(!d)return setTimeout(go,0);let h=0;const on=()=>d.hasAttribute('data-wgfhold')||d.classList.contains('wg-fhold')||d.hasAttribute('data-wglh')||d.classList.contains('wg-hold');new MutationObserver(()=>{if(on())h=1;else if(h&&!window.__v)window.__v=performance.now()}).observe(d,{attributes:true})};go()})()"""
def rt(c,lite=True):
  c.route(lambda x:any(q in x for q in('google-analytics','googletagmanager','clarity')),lambda r:r.abort())
  if lite:
    c.route(lambda x:'wg-site-assets/mz.js' in x,lambda r:r.fulfill(path='dist/lite.js',content_type='application/javascript; charset=utf-8') if '?d=' in r.request.url else r.continue_())
    c.route(lambda x:'wg-site-assets/b/' in x,lambda r:r.fulfill(path='dist/b/'+r.request.url.split('/b/')[1].split('?')[0],headers={'access-control-allow-origin':'*','content-type':'font/woff2' if 'woff2' in r.request.url else 'application/javascript; charset=utf-8'}))
if __name__=='__main__':
 with sync_playwright() as p:
  b=p.chromium.launch()
  for w,h,th in((390,844,2),(1280,900,1)):
   R={0:[],1:[]}
   for i in range(5):
    for L in(0,1):
     c=b.new_context(viewport={'width':w,'height':h},is_mobile=w<600,has_touch=w<600);c.add_init_script(I);rt(c,L)
     g=c.new_page();er=[];g.on('pageerror',lambda e:er.append(str(e)[:120]));d=c.new_cdp_session(g);d.send('Performance.enable');d.send('Emulation.setCPUThrottlingRate',{'rate':th})
     g.goto(U,timeout=90000);g.wait_for_timeout(4500);m={x['name']:x['value'] for x in d.send('Performance.getMetrics')['metrics']}
     e=g.evaluate("[performance.getEntriesByType('navigation')[0].responseEnd,window.__v||0,window.__wgLite||0,performance.getEntriesByType('navigation')[0].domContentLoadedEventStart]")
     R[L].append([e[1]-e[0],(m['LayoutDuration']+m['RecalcStyleDuration'])*1000,m['TaskDuration']*1000,e[3]-e[0]])
     if L and i==0:g.screenshot(path=f'p{w}.png');print('lite?',e[2],er)
     c.close()
   for L in(0,1):print(w,['いま','試作'][L],'表示まで%d 書式%d 総処理%d DCL%d'%tuple(S.median(x) for x in zip(*R[L])),flush=True)
