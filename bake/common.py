import os,json
HERE=os.path.dirname(os.path.abspath(__file__));ROOT=os.path.dirname(HERE);OUT=os.path.join(HERE,'out');DIST=os.path.join(HERE,'dist')
SITE='https://whiteglasses.co.jp/magazine/'
LEG="document.write('<script src=\"https://shiromeganesan.github.io/wg-site-assets/mz.js?legacy\"><\\/script>')"
JS='application/javascript; charset=utf-8'
SKIP=('google-analytics','googletagmanager','clarity')
def rt(c,lite=True,local=True,slow=False):
  """lite=False: 今までの方式で表示 / lite=True: 保存方式（local=True なら手元の dist を使う）"""
  c.route(lambda x:any(q in x for q in SKIP),lambda r:r.abort())
  entry=lambda x:'wg-site-assets/lite.js' in x or 'wg-site-assets/mz.js?d=' in x
  if not lite:
    c.route(entry,lambda r:r.fulfill(body=LEG,content_type=JS))
    if local:c.route(lambda x:x.endswith('mz.js?legacy'),lambda r:r.fulfill(path=os.path.join(ROOT,'mz.js'),content_type=JS))  # 検査中に公開側の mz.js が新しくなっても、同じ版どうしで比べる
    return
  if local:
    c.route(entry,lambda r:r.fulfill(path=os.path.join(DIST,'lite.js'),content_type=JS))
    def b(r):
      if slow and 'woff2' in r.request.url:
        import time;time.sleep(4)
      n=r.request.url.split('/b/')[1].split('?')[0]
      r.fulfill(path=os.path.join(DIST,'b',n),headers={'access-control-allow-origin':'*','content-type':'font/woff2' if 'woff2' in n else JS})
    c.route(lambda x:'wg-site-assets/b/' in x,b)
HASH_BODY="""var h=5381,w=document.createTreeWalker(s8,4),n,l=0,i,s;function A(s){for(i=0;i<s.length;i++){h=(h*33^s.charCodeAt(i))>>>0;l++}}while(n=w.nextNode()){if(/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName))continue;A(n.data.replace(/[\\s\\u200b\\u2060\\u00ad]/g,''))}[].forEach.call(s8.querySelectorAll('a[href]'),function(a){A(a.getAttribute('href').split('?')[0])});return h+'-'+l"""
def plus(g):  # スマホのメニューの「＋」を実際に押して、開く・閉じるを確かめる（2026-12-24：保存方式で開かなくなっていたのを見落としたため追加）
  g.evaluate("scrollTo(0,0)");g.wait_for_timeout(400);g.evaluate("document.querySelector('.btn_navigationToggle').click()");g.wait_for_timeout(700);o=[]
  H="i=>document.querySelectorAll('.m_navigationMenu li.wgdd')[i].querySelector('.wgsub').offsetHeight>0"
  for i in range(g.evaluate("document.querySelectorAll('.m_navigationMenu li.wgdd').length")):
    for _ in(0,1):
      p=g.evaluate("i=>{const r=document.querySelectorAll('.m_navigationMenu li.wgdd>a.wglabel')[i].getBoundingClientRect();return [r.right-12,r.top+r.height/2]}",i);g.mouse.click(*p);g.wait_for_timeout(300);o.append(g.evaluate(H,i))
  g.evaluate("document.querySelector('.btn_navigationToggle').click()");g.wait_for_timeout(400);return o
