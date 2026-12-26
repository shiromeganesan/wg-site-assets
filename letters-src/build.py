import re,json,html,base64,subprocess,os,glob,sys
os.chdir('/home/claude/fc')
src=open('wglt.html').read()
MD=open('draft.md').read()
W={'野崎':('nozaki','野崎 大輔','（白メガネ）','DAISUKE NOZAKI'),'原口':('haraguchi','原口 暢之','','NOBUYUKI HARAGUCHI'),'渡邊':('watanabe','渡邊 裕太朗','','YUTARO WATANABE'),'爾見':('shikami','爾見 一樹','','KAZUKI SHIKAMI')}
NB={'retail':'小売の販促やデータを|売ってきた方へ','sales-keep':'広告を売る仕事を|続けてきた方へ','first-year':'入社して1年たたずに、|次を考え始めた方へ','back-to-team':'独立や起業を経て、|組織に戻った方へ','stay-top':'今の会社で、上を|目指すと決めた方へ','deadline':'退職日が、|先に決まっている方へ','tech-director':'技術の話も分かる|ディレクターの方へ','full-funnel':'提案から運用まで、|ひとりで担ってきた方へ','maker-ops':'つくるのも、回すのも|自分という方へ','crm':'CRMやLINEで、お客様と|向き合ってきた方へ','editor':'書く人から、数字を|持つ人になった方へ','research':'調査や分析を、|長く続けてきた方へ','big-budget':'大きな予算の案件を|率いている方へ','transferred':'異動や転職で、好きだった|仕事から離れた方へ','many-jobs':'転職の回数が、|気になっている方へ','other-industry':'まったく違う業界から、|ここに来た方へ','event':'イベントや展示会を、|つくってきた方へ','two-skills':'前の仕事も今の仕事も、|手放したくない方へ','ai-lead':'社内のAI活用を、|任されている方へ','not-that-way':'経歴だけで、行き先を|決められたくない方へ'}
ART={'retail':('retail-media-career','リテールメディアへの転職を読む'),'sales-keep':('agency-sales-ai','広告代理店の営業のこれからを読む'),'first-year':('agency-stay-or-leave','支援会社に残るか、転職するかの記事を読む'),'back-to-team':('brand-manager','ブランドマネージャーの仕事内容を読む'),'stay-top':('marketer-market-value','マーケターの市場価値を読む'),'deadline':('offer-compare','複数内定の比べ方を読む'),'tech-director':('product-manager','PdMの仕事内容を読む'),'full-funnel':('business-planning','事業企画の仕事内容を読む'),'maker-ops':('marketer-generalist','マーケターの仕事内容を読む'),'crm':('crm-ma','CRMマーケターの仕事内容を読む'),'editor':('seo-content','SEO・コンテンツの仕事内容を読む'),'research':('data-research','データアナリストの仕事内容を読む'),'big-budget':('ad-ops-next-career','広告運用のキャリアパスを読む'),'transferred':('public-relations','広報・PRの仕事内容を読む'),'many-jobs':('marketer-interview','マーケティング職の面接対策を読む'),'other-industry':('digital-marketing-career-change','デジタルマーケティング職の転職を読む'),'event':('sales-promotion','販促・プロモーション・宣伝の仕事内容を読む'),'two-skills':('public-relations','広報・PRの仕事内容を読む'),'ai-lead':('ad-ops-ai-future','広告運用の将来性を読む'),'not-that-way':('marketer-career-path','マーケターのキャリアパスを読む')}
SH=[('job','ads','広告運用・営業',['ad-ops','agency-sales','sales-keep','big-budget','full-funnel','maker-ops']),
('job','make','制作・メディア',['creative','media','editor','tech-director']),
('job','pr','PR・SNS・販促',['brand-side','event','retail']),
('job','inhouse','事業会社・EC',['solo-marketer','ec','crm']),
('job','saas','SaaS・分析・AI',['saas','research','ai-lead']),
('job','new','別の業界から',['career-change','other-industry']),
('mind','stay','残るか迷っている',['many-clients','first-year','stay-top','not-now']),
('mind','next','次が決めきれない',['to-inhouse','manager','two-skills','favorite','not-that-way']),
('mind','past','経歴が気になる',['many-jobs','back-to-team','transferred']),
('mind','due','期限が迫っている',['deadline','offers'])]
L={}
for m in re.finditer(r'<article class="lt" id="to-([\w-]+)" data-w="(\w+)".*?</article>',src,re.S):
  a=m[0];i=m[1];t=re.search(r'<h2>(.*?)</h2>',a,re.S)[1];nb=re.findall(r'<span class="nb">(.*?)</span>',t)
  body=re.findall(r'<p(?: class="hy")?>.*?</p>',a.split('</h2>')[1].split('<div class="sg">')[0],re.S)
  sg=re.search(r'<div class="sg">.*?</svg></span>(<div>.*?</div>)</div></div>',a,re.S)[1]
  ar=re.search(r'magazine/([\w-]+)/">(.*?) →</a>',a)
  L[i]=dict(w=m[2],nb=nb,body=body,art=(ar[1],ar[2]))
  W[m[2]]=(sg,)
for m in re.finditer(r'^### (.+?)\n書き手：(\S\S).*?id：([\w-]+)\n\n(.*?)(?=^### |^---)',MD,re.S|re.M):
  i=m[3];ps=[html.escape(x.strip(),quote=False) for x in m[4].strip().split('\n\n')]
  assert NB[i].replace('|','')==m[1],(i,m[1])
  L[i]=dict(w=W[m[2]][0],nb=NB[i].split('|'),body=['<p class="hy"><mark>%s</mark></p>'%p[4:] if p.startswith('【仮説】') else '<p>%s</p>'%p for p in ps],art=ART[i])
N=len(L);assert N==35 and sorted(sum([s[3] for s in SH],[]))==sorted(L),N
NM={v[0]:v for k,v in W.items() if len(v)==4}
nb=lambda x:''.join('<span class="nb">%s</span>'%s for s in x)
ST=lambda w,a='aria-hidden="true"':'<span class="st s-%s" %s><svg viewBox="0 0 84 34" aria-hidden="true"><use href="#wgpm"></use></svg></span>'%(w,a)
def env(i):
  l=L[i];n=NM[l['w']];return '<li><a class="env" href="#to-%s" data-l="%s"><span class="ad">%s</span><span class="fr"><b>%s%s</b><i>%s</i></span>%s</a></li>'%(i,i,nb(l['nb']),n[1],n[2],n[3],ST(l['w']))
TOT={g:sum(len(s[3]) for s in SH if s[0]==g) for g in('job','mind')}
def finder():
  o='<div class="tb" id="pile"><button type="button" data-g="job" aria-pressed="true">仕事から選ぶ</button><button type="button" data-g="mind" aria-pressed="false">今の気持ちから選ぶ</button></div>'
  for g in('job','mind'):
    f=[s for s in SH if s[0]==g]
    o+='<div class="rack" data-p="%s"%s><div class="slots" role="group" aria-label="%s">'%(g,'' if g=='job' else ' hidden','お仕事' if g=='job' else '今の気持ち')
    o+=''.join('<button type="button" data-s="%s" aria-pressed="%s">%s<small>%d通</small></button>'%(s[1],'true' if k==0 else 'false',s[2],len(s[3])) for k,s in enumerate(f))+'</div>'
    o+='<div class="shelf">'+''.join('<ul class="pile" data-q="%s"%s>%s</ul>'%(s[1],'' if k==0 else ' hidden','\n'.join(map(env,s[3]))) for k,s in enumerate(f))+'</div></div>'
  return o
PLAIN=lambda i:''.join(L[i]['nb'])
def art(i):
  l=L[i];s=next(s for s in SH if i in s[3]);oth=[x for x in s[3] if x!=i]
  k=s[3].index(i);oth=(s[3][k+1:]+s[3][:k])[:3]
  return '''<article class="lt" id="to-%s" data-w="%s" hidden>
<div class="paper"><h2>%s</h2>%s
<div class="sg">%s%s</div></div>
<div class="an"><h3><span class="nb">この仮説、</span><span class="nb">当たっていましたか？</span></h3><div class="vt"><button type="button" aria-pressed="false" data-v="hit">当たっている</button><button type="button" aria-pressed="false" data-v="miss">少し違う</button></div>
<div class="re" aria-live="polite"><p data-r="hit" hidden>では、続きを一緒に話してみませんか？ キャリア設計面談は60〜90分、オンライン対面型です。転職すると決めていなくても大丈夫です。</p><p data-r="miss" hidden>どこが違いましたか？ 違うと感じたところは、キャリアを整理する手がかりになります。申し込みフォームの「ご希望やメッセージ」に、ひと言そのままお書きください。</p></div>
<a class="bt" href="https://whiteglasses.co.jp/entry/?from=letter-%s">キャリア設計面談を申し込む<small>無料・約2分</small></a>
<p class="mo"><a href="https://whiteglasses.co.jp/magazine/%s/">%s →</a></p></div>
<div class="nx"><h3>近い宛名の手紙</h3><ul>%s</ul><a class="bk" href="#pile">宛名を選び直す ↑</a></div></article>'''%(i,l['w'],nb(l['nb']),''.join(l['body']),ST(l['w'],'role="img" aria-label="%s"'%NM[l['w']][1]),W[l['w']][0],i,l['art'][0],l['art'][1],''.join('<li><a href="#to-%s" data-l="%s">%s</a></li>'%(x,x,PLAIN(x)) for x in oth))
def allp():
  o='<details class="all"><summary>%d通すべての宛名を見る</summary><div class="ag">'%N
  for s in SH:o+='<div><h3>%s</h3><ul>%s</ul></div>'%(s[2],''.join('<li><a href="#to-%s" data-l="%s">%s</a></li>'%(x,x,PLAIN(x)) for x in s[3]))
  return o+'</div></details>'
css=re.findall(r'<style[^>]*>(.*?)</style>',src,re.S)[0]
css=re.sub(r'@font-face\{.*?\}','',css,1,re.S)
p='html body #wglt#wglt '
NEW='''
.tb{max-width:none!important;gap:0!important;margin-bottom:14px!important}
.tb button{min-height:56px!important;font-size:min(15.5px,4vw)!important}
.tb button+button{border-left:0!important}
.slots{display:grid!important;grid-template-columns:1fr 1fr!important;gap:8px!important;margin-bottom:18px!important}
.slots button{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:6px!important;min-height:50px!important;padding:6px 11px!important;border:1px solid #9fb6cf!important;font-size:min(14px,3.65vw)!important;line-height:1.35!important;text-align:left!important}
.slots button small{font-weight:400!important;font-size:12px!important;color:var(--g)!important;white-space:nowrap!important}
.slots button[aria-pressed=true]{background:var(--i)!important;border-color:var(--n)!important;box-shadow:inset 0 0 0 1px var(--n)!important}
.slots button[aria-pressed=true] small{color:var(--n)!important}
.env .st svg,.sg .st svg{stroke:#063067!important;stroke-width:1.4!important;fill:none!important}
.env[aria-current]{outline-width:2px!important}
.ad .nb{display:table!important}
.an h3 .nb{font-family:var(--min)!important}
.top{padding-bottom:36px!important}
.nx{background:transparent!important;padding:26px 4px 0!important}
.nx h3,.all h3{font-size:18px!important;line-height:1.5!important}
.nx ul{margin-top:6px!important}
.nx li,.all li{border-bottom:1px solid #cfc5bb!important}
.nx li a,.all li a{display:flex!important;align-items:center!important;min-height:48px!important;padding:8px 0!important;color:var(--n)!important;font-size:15px!important;line-height:1.5!important;text-decoration:none!important}
.nx li a:hover,.all li a:hover{text-decoration:underline!important;text-underline-offset:4px!important}
.bk{display:inline-flex!important;align-items:center!important;min-height:48px!important;margin-top:8px!important;color:var(--n)!important;font-weight:700!important;font-size:14.5px!important;text-underline-offset:4px!important}
.all{max-width:1180px!important;margin:0 auto!important;padding:0 18px 40px!important}
.all summary{display:flex!important;align-items:center!important;justify-content:space-between!important;min-height:56px!important;border-top:1px solid #b9a998!important;border-bottom:1px solid #b9a998!important;color:var(--n)!important;font-weight:700!important;font-size:15px!important;cursor:pointer!important;list-style:none!important}
.all summary::-webkit-details-marker{display:none!important}
.all summary::after{content:"＋"!important;font-weight:400!important;font-size:18px!important}
.all[open] summary::after{content:"−"!important}
.all .ag{display:grid!important;gap:26px 40px!important;padding-top:24px!important}
.desk:not(:has(.lt:not([hidden]))){padding:0!important}'''
def scope(c):
  o=''
  for ln in c.strip().split('\n'):
    sel,b=ln.split('{',1);o+=','.join(p+s for s in sel.split(','))+'{'+b
  return o
css+=scope(NEW)+'@media(max-width:359px){'+scope('.slots button{padding:6px 8px!important}\n.slots button small{font-size:11.5px!important}')+'}'
css+='@media(min-width:760px){'+scope('.slots{grid-template-columns:repeat(3,1fr)!important}\n.tb{max-width:560px!important}\n.all .ag{grid-template-columns:repeat(2,1fr)!important}')+'}'
css+='@media(min-width:1000px){'+scope('.rack{display:grid!important;grid-template-columns:236px minmax(0,1fr)!important;gap:28px!important;align-items:start!important}\n.slots{grid-template-columns:1fr!important;margin:0!important}\n.slots button{font-size:15px!important;padding:8px 14px!important}\n.pile{grid-template-columns:repeat(2,minmax(0,1fr))!important}\n.all .ag{grid-template-columns:repeat(3,1fr)!important}\n.env{min-height:138px!important}')+'}'
css+=p+'[hidden]{display:none!important}'
js=open('wgl.js').read().split('>',1)[1]
js=js.replace('''root.querySelectorAll(".pile").forEach(function(x){x.hidden=x.dataset.p!==g});
}''','''root.querySelectorAll(".rack").forEach(function(x){x.hidden=x.dataset.p!==g});
}
function shelf(s){
var u=root.querySelector('.pile[data-q="'+s+'"]');if(!u)return;var r=u.closest(".rack");
r.querySelectorAll(".pile").forEach(function(x){x.hidden=x!==u});
r.querySelectorAll("button[data-s]").forEach(function(x){x.setAttribute("aria-pressed",x.dataset.s===s)});
}''').replace('if(on)group(on.closest(".pile").dataset.p);','if(on){group(on.closest(".rack").dataset.p);shelf(on.closest(".pile").dataset.q)}')
js=js.replace('g=e.target.closest("button[data-g]");','g=e.target.closest("button[data-g]"),s=e.target.closest("button[data-s]");\nif(s){shelf(s.dataset.s);ev("letter_shelf",{shelf:s.dataset.s})}')
assert 'letter_shelf' in js and 'shelf(on' in js and '.rack' in js
hero=re.search(r'<div class="hero">.*?</picture></div>',src,re.S)[0]
a='妄想まじりの仮説で書いた15通です。いちばん近い宛名を開いてください。';assert a in hero
hero=hero.replace(a,'妄想まじりの仮説で書いた%d通です。仕事か気持ちを選ぶと、近い宛名が出てきます。'%N)
e=src.find('<div class="end">');end=src[e:];end=end[:re.search(r'</div>\s*</div>',end).end()].replace('15通',str(N)+'通')
sym='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><symbol id="wgpm" viewBox="0 0 84 34">'+''.join('<path d="M0 %dq7-6 14 0t14 0 14 0 14 0 14 0 14 0"></path>'%y for y in(6,13,20,27))+'</symbol></svg>'
order=sum([s[3] for s in SH],[])
body=sym+hero+'\n<div class="top"><div class="in">'+finder()+'</div></div>\n<div class="desk">'+'\n'.join(map(art,order))+'</div>\n'+allp()+'\n'+end
txt=''.join(sorted(set(re.sub(r'<[^>]+>','',body))|set('0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ')));open('ch.txt','w').write(txt)
f=glob.glob('f/node_modules/@expo-google-fonts/shippori-mincho-b1/**/*500*.ttf',recursive=True)[0]
subprocess.run(['pyftsubset',f,'--text-file=ch.txt','--flavor=woff2','--output-file=l.woff2'],check=True)
B=open('l.woff2','rb').read();print('font KB',len(B)//1024,'chars',len(txt),'letters',N)
ff='@font-face{font-family:"WG Letter";src:url(data:font/woff2;base64,%s) format("woff2");font-weight:400 700;font-display:block}'%base64.b64encode(B).decode()
inner='<div class="wglt" id="wglt"><style>'+ff+css+'</style>'+body+'</div>'
open('new_block.html','w').write(inner);open('new_script.js','w').write(js)
pg='<!DOCTYPE html><html lang="ja"><head><meta charset="utf-8"><title>コンサルタントからの手紙 35通版（プレビュー）</title><meta name="claude:search" content="whiteglasses.co.jp/letters/ を35通に増やすリデザイン案。仕事か気持ち→分類→封筒の順に選ぶと手紙が開く。"><meta name="viewport" content="width=device-width,initial-scale=1"><style>:root{color-scheme:light}html{-webkit-text-size-adjust:100%}body{margin:0;background:#ebe5df;overflow-x:clip}.pv{font:12px/1.6 "Hiragino Sans",Meiryo,"Noto Sans CJK JP",sans-serif;color:#566374;padding:8px 18px;background:#fff}</style></head><body><div class="pv">公開前のプレビュー（サイト共通のヘッダー・フッターは省略）</div>'+inner+'<script>'+js+'</script></body></html>'
os.makedirs('out',exist_ok=True);open('out/index.html','w').write(pg);print('KB',len(pg)//1024)
