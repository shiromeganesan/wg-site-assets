# リンク切れの点検（2026-12-27 白メガネ社長「目的はデッドリンク」）。python3 tools/deadlink.py
# サイトマップの全ページにあるリンクを、1件ずつ実際に開く。計測のスクリプトは動かないので、アクセス数には入らない。
# 失敗（終了コード1）：自社ページが200で開かない／外のページが404・410、またはドメインが無い／自社ページ内の飛び先が無い
# 参考（失敗にしない）：外のサイトの403・429・999・503など。自動のアクセスを断っているだけ、または一時的なことがある
import re,html,sys,time,socket,collections,urllib.request,urllib.error,urllib.parse,concurrent.futures as F
UA={'User-Agent':'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36','Accept':'text/html,*/*','Accept-Language':'ja'}
B='https://whiteglasses.co.jp'
# スクリプトが動かす飛び先（HTMLにIDが無くてよい。12/27にブラウザで動きを確認）：一覧の絞り込み、/voice/ の担当別。/entry/ の「上部に戻る」は画面に出ていない部品
JSANC=re.compile(r'/magazine/#(t=|career$)|/voice/#vo-m-(nozaki|haraguchi|watanabe|shikami)$|/entry/#section-4$')
def get(u):
  for i in range(3):
    try:
      r=urllib.request.urlopen(urllib.request.Request(urllib.parse.quote(u,safe=":/?&=#%@!$'()*+,;~[]"),headers=UA),timeout=40);return r.status,r.read().decode('utf8','replace')
    except urllib.error.HTTPError as e:
      c=(e.code,'')
      if e.code in(403,410,999):break
    except urllib.error.URLError as e:c=('ドメインが無い' if isinstance(e.reason,socket.gaierror) else 'つながらない','')
    except Exception as e:c=('つながらない','')
    time.sleep(4*(i+1))
  return c
def main():
  S=re.findall(r'<loc>([^<]+)',get(B+'/sitemap.xml')[1])
  if len(S)<50:print('NG サイトマップを読めない',len(S));return 1
  with F.ThreadPoolExecutor(5) as x:P=dict(zip(S,x.map(get,S)))
  W=collections.defaultdict(set);ids={};ng=[];memo=[]
  for p,(c,h) in P.items():
    if c!=200:ng.append((c,p,'サイトマップにあるページ'))
    h=re.sub(r'<!--.*?-->|<script\b.*?</script>','',h,flags=re.S);ids[p.rstrip('/')]=set(re.findall(r'\b(?:id|name)="([^"]+)"',h))
    for a in re.findall(r'<a\b[^>]*?\bhref="([^"]*)"',h):
      a=html.unescape(a).strip()
      if a and not re.match(r'(mailto|tel|javascript|line):',a):W[urllib.parse.urljoin(p,a)].add(p.replace(B,''))
  U=collections.defaultdict(set)
  for u,ps in W.items():U[u.split('#')[0]]|=ps
  L=[u for u in U if u not in P]
  with F.ThreadPoolExecutor(6) as x:R=dict(zip(L,x.map(get,L)))
  for u,(c,_) in R.items():
    if c!=200:(ng if u.startswith(B) or c in(404,410,'ドメインが無い') else memo).append((c,u,sorted(U[u])[:5]))
  for u,ps in W.items():
    b,_,i=u.partition('#');k=b.split('?')[0].rstrip('/');i=urllib.parse.unquote(i)
    if i and k in ids and P.get(k+'/',P.get(k,(0,)))[0]==200 and i not in ids[k] and not JSANC.search(u):ng.append(('飛び先が無い',u,sorted(ps)[:5]))
  print('ページ %d、リンク先 %d'%(len(S),len(U)))
  for x in memo:print('参考',*x)
  for x in ng:print('NG',*x)
  print('リンク切れ %d件'%len(ng));return 1 if ng else 0
if __name__=='__main__':sys.exit(main())
