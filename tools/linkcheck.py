# リンクの点検（2026-12-26 白メガネ社長「再発を防ぐ方法を考えて実装」）
# 使い方： python3 tools/linkcheck.py [--local] [--webkit] [ページの一部…]
#   --local  手元の mz.css・mz.js・site-font.js を差し込んで、push する前に確かめる
#   --webkit スマホ幅を iPhone と同じ表示方式（WebKit）で見る
# 見るもの（スマホ390px・PC1280px、サイトマップの全ページ）
#   色ずれ     ：文中リンクの中で、一部の文字だけ色が違う（12/26「参考資料5」の件）
#   かっこ     ：リンクの範囲が、かっこの片方だけを含んでいる
#   空リンク   ：文字も画像もないリンク
# 計測（GA4など）と送信（POST）は止めて開くので、アクセス数には入らない。1件でもあれば終了コード1。
import asyncio,os,re,sys,urllib.request
from playwright.async_api import async_playwright
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BLOCK=('google-analytics','googletagmanager','analytics.','clarity','doubleclick','script.google','facebook','beacon')
LOCAL=('mz.css','mz.js','site-font.js')
JS=r'''()=>{const out=[],PART='mz-k,.wgob,.wgnw';
document.querySelectorAll('a[href]').forEach(a=>{const tx=a.textContent.replace(/[\u2060\s]+/g,' ').trim();
 const med=a.querySelector('img,svg,i,picture,video,style,[style*="background"],[class*="img"],[data-wg-en]');
 if(!tx){if(!med&&!a.getAttribute('aria-label')&&!a.hasAttribute('data-lity')&&getComputedStyle(a).backgroundImage==='none'&&!a.id&&!a.className)out.push(['空リンク','（文字なし）',a.getAttribute('href').slice(0,70)]);return}
 if([['「','」'],['『','』'],['（','）'],['【','】']].some(([o,c])=>tx.split(o).length!==tx.split(c).length))out.push(['かっこ',tx.slice(0,50),'']);
 if(!a.getClientRects().length)return;
 a.querySelectorAll(PART).forEach(e=>{if(e.textContent.trim()&&e.getClientRects().length&&getComputedStyle(e).color!==getComputedStyle(e.parentElement).color)out.push(['色ずれ',tx.slice(0,50),e.textContent])});
 if([...a.querySelectorAll('*')].some(e=>!/^(inline|inline-block|none)$/.test(getComputedStyle(e).display)))return;
 const p=a.parentElement,own=[...p.childNodes].some(n=>n!==a&&n.textContent.trim());if(!own||!a.closest('p,li,td,dd'))return;
 const w=document.createTreeWalker(a,4),C=new Map();let n;while(n=w.nextNode())if(n.data.replace(/[\u2060\s]/g,'')){const c=getComputedStyle(n.parentElement).color;C.set(c,(C.get(c)||'')+n.data.trim())}
 if(C.size>1)out.push(['色ずれ',tx.slice(0,50),[...C.values()].sort((x,y)=>x.length-y.length)[0].slice(0,20)])});
return[...new Set(out.map(x=>JSON.stringify(x)))].map(x=>JSON.parse(x))}'''
async def main():
  args=[a for a in sys.argv[1:] if not a.startswith('--')];local='--local' in sys.argv;wk='--webkit' in sys.argv
  x=urllib.request.urlopen(urllib.request.Request('https://whiteglasses.co.jp/sitemap.xml',headers={'User-Agent':'Mozilla/5.0'}),timeout=60).read().decode()
  U=[u for u in re.findall(r'<loc>([^<]+)',x) if not args or any(a in u for a in args)]
  if not U:print('NG: 対象のページがない');sys.exit(1)
  bad=[];err=[];sem=asyncio.Semaphore(3)
  async with async_playwright() as p:
    cr=await p.chromium.launch();sp=await p.webkit.launch() if wk else cr
    async def route(r):
      u=r.request.url
      if any(k in u for k in BLOCK) or r.request.method=='POST':return await r.abort()
      f=u.split('?')[0].split('/')[-1]
      if local and 'wg-site-assets' in u:
        if f in LOCAL and '/wg-site-assets/'+f in u:return await r.fulfill(path=os.path.join(ROOT,f))
        if '/wg-site-assets/b/' in u and f.endswith('.js'):return await r.abort()  # 整形済みは使わず、手元の共通ファイルで組ませる
      await r.continue_()
    async def one(u,sm):
      async with sem:
        for k in range(3):
          c=await (sp if sm else cr).new_context(viewport={'width':390 if sm else 1280,'height':850},is_mobile=sm)
          try:
            await c.route('**/*',route);g=await c.new_page()
            await g.goto(u,wait_until='domcontentloaded',timeout=60000);await g.wait_for_timeout(6000)
            for o in await g.evaluate(JS):bad.append(('スマホ' if sm else 'PC',u.replace('https://whiteglasses.co.jp','') or '/',*o))
            return
          except Exception as e:m=str(e)[:100]
          finally:await c.close()
        err.append((u,m))
    await asyncio.gather(*[one(u,s) for u in U for s in(True,False)])
  for b in sorted(bad):print('NG',*b,sep=' | ')
  for e in err:print('開けない',*e,sep=' | ')
  print(f'{len(U)}ページ×2：'+('OK: リンクのミス0件' if not bad and not err else f'NG {len(bad)}件、開けない {len(err)}件'))
  sys.exit(1 if bad or err else 0)
asyncio.run(main())
