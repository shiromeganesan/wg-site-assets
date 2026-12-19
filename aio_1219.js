// 2026-12-19 AI検索向けの改修（marketer-salary／digital-marketing-jobs／sns-marketing）
// ペライチ編集画面で (0,eval)(await (await fetch('https://raw.githubusercontent.com/shiromeganesan/wg-site-assets/main/aio_1219.js')).text()) → 保存
(function(){
const fr=[...document.querySelectorAll('iframe')].find(f=>{try{return f.contentDocument.querySelector('article.wgmz')}catch(e){return false}});
if(!fr)return 'noframe';
const d=fr.contentDocument,A=d.querySelector('article.wgmz');const T=e=>e.textContent.replace(/[\u2060\u200b]/g,'');const log=[];
const H2=re=>[...A.querySelectorAll('h2')].find(h=>re.test(T(h)));
const all=T(A);
let slug=null;
if(/マーケター・マーケティング職の年収|年齢別の年収相場/.test(all)&&H2(/職種・経験別の年収相場/))slug='marketer-salary';
else if(H2(/領域を絞らないマーケター（全般）/))slug='digital-marketing-jobs';
else if(H2(/SNSの経験から広げられるキャリア/))slug='sns-marketing';
if(!slug)return 'unknown';
const C={
'marketer-salary':{
 before:/未経験からマーケターに転職したときの年収/,
 h2:'あなたの年収の目安をチェック：年齢と職種で比べる',
 lead:'入社するときの年齢と、目指す職種・経験を選ぶと、ホワイトグラッシーズの支援で入社が決まった方の年収の中央値とボリュームゾーンが出ます。今の年収を入れると、その幅のどこにいるかも分かります。',
 tool:'salary',
 fb:'年齢別・職種別の年収の中央値とボリュームゾーンは、上の2つの表にまとめています。',
 faq:[
  ['広告運用の年収はどれくらいですか？','支援会社の広告運用・コンサルタント（経験者）として転職が決まった方の入社時の年収は、中央値約520万円、ボリュームゾーンは460万〜590万円です（ホワイトグラッシーズ調べ、2022年10月〜2026年11月に入社した方）。未経験から支援会社の営業・広告運用などに入った方は、中央値約450万円が中心です。'],
  ['年収500万円・600万円は、マーケターとして高いですか？','年齢で見ると判断しやすくなります。入社が決まった方の年収の中央値は、25〜27歳で約500万円、28〜30歳で約510万円、31〜34歳で約610万円、35歳以上で約650万円です（ホワイトグラッシーズ調べ、2022年10月〜2026年11月に入社した方）。たとえば28〜30歳で600万円なら、ボリュームゾーン（480万〜580万円）より上にあたります。記事内の「年収の目安チェック」で、年齢と職種を選んで比べられます。']
 ]},
'digital-marketing-jobs':{
 before:/職種の選び方：今の経験から、隣の職種へ広げる/,
 h2:'あなたに合いそうなマーケティングの職種を、3つの質問で見る',
 lead:'今のお仕事、これから力を入れたいこと、得意なことの3つを選ぶと、12職種のうち合いそうな職種を3つ表示します。それぞれの職種図鑑で、仕事内容と求められる経験を確かめられます。',
 tool:'jobs',
 fb:'12職種の仕事内容と必須条件の目安は、この記事の各職種の説明と「職種ごとの必須条件の目安」で比べられます。',
 faq:[
  ['マーケティングは業種ですか？職種ですか？','職種です。業種は会社が営む事業の種類（メーカー、小売、広告業など）、職種は一人ひとりが担う仕事の種類を指します。マーケティングはどの業種の会社にもある仕事なので職種にあたります。一方で、広告代理店のようにマーケティングの支援そのものを事業にしている会社は、業種で見ると広告業やサービス業に分類されます。'],
  ['マーケティング部門の部署名や職種名には、どんなものがありますか？','部署名は「マーケティング部」「デジタルマーケティング部」「ブランド戦略部」「宣伝部」「販売促進部」「CRM推進部」など、会社によってさまざまです。職種名も「マーケター」「デジタルマーケター」「ブランドマネージャー」「グロースマーケター」などに分かれます。名前が違っても中身が近いことが多いため、この記事では仕事の中身で12職種に整理しています。']
 ]},
'sns-marketing':{
 before:/よくある質問/,
 h2:'今のSNSの経験から、次に進める道を見る',
 lead:'今のSNSの経験に近いものを選ぶと、求人の年収の目安と、次に進める道を表示します。',
 tool:'sns',
 fb:'SNSの経験から広げられるキャリアは、上の「SNSの経験から広げられるキャリア」にまとめています。',
 faq:[
  ['SNSマーケターとは、どんな職種ですか？','SNSマーケターは、Instagram・TikTok・X・YouTubeなどのSNSを使って、商品やブランドを知ってもらい、好きになってもらい、購入や来店につなげる職種です。投稿をつくる運用だけでなく、目的の設定、企画、インフルエンサー施策やSNS広告との組み合わせ、数字での振り返りまでを担います。求人の中心は、企業のSNSを支援する会社です。'],
  ['SNS運用とSNSマーケティングでは、どちらが年収が高いですか？','求人では職種名よりも、担う仕事によって年収が変わります。ホワイトグラッシーズが紹介できるSNSの求人の年収（下限〜上限の中央値）は、運用・企画で420万〜630万円、営業・提案で500万〜700万円、リーダー・責任者で500万〜800万円です（2026年12月6日時点）。運用から始めて、企画・提案やチームの責任まで担当を広げると、年収の幅も上がります。']
 ]}
}[slug];
log.push(slug);
// 1) ツールの見出しと入れ物
if(!A.querySelector('#mz-tool')){
 const nx=H2(C.before);
 if(nx){nx.insertAdjacentHTML('beforebegin','<h2 id="mz-tool">'+C.h2+'</h2><p>'+C.lead+'</p><div class="mz-tool" data-tool="'+C.tool+'"><p class="mzt-fb">'+C.fb+'</p></div>');log.push('tool');
  const toc=A.querySelector('.mz-toc');
  if(toc&&nx.id){const a=toc.querySelector('a[href="#'+nx.id+'"]');if(a){const li=a.closest('li');if(li){const n=li.cloneNode(true);const na=n.querySelector('a');na.setAttribute('href','#mz-tool');na.textContent=C.h2;li.before(n);log.push('toc')}}}
 }else log.push('NObefore');
}else log.push('tool-exists');
// 2) FAQ
const fq=A.querySelector('div.mz-faq');
if(fq){const ps=[...fq.querySelectorAll(':scope>p')].filter(p=>/^Q\./.test(T(p).trim()));const last=ps[ps.length-1];let after=last;
 C.faq.forEach(([q,a])=>{if(ps.some(p=>T(p).includes(q)))return;const n=d.createElement('p');n.innerHTML='<b>Q. '+q+'</b><br>A. '+a;after.after(n);after=n;log.push('faq')})}
else log.push('NOfaq');
// 3) 構造化データ
d.querySelectorAll('script[type="application/ld+json"]').forEach(s=>{let j;try{j=JSON.parse(s.textContent)}catch(e){return}
 const walk=o=>{if(Array.isArray(o))o.forEach(walk);else if(o&&typeof o=='object'){if(o.dateModified)o.dateModified='2026-12-19';
  if(o['@type']=='FAQPage'&&Array.isArray(o.mainEntity)){C.faq.forEach(([q,a])=>{if(!o.mainEntity.some(x=>x.name==q))o.mainEntity.push({"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}})});log.push('ldfaq:'+o.mainEntity.length)}
  Object.values(o).forEach(walk)}};walk(j);s.textContent=JSON.stringify(j)});
// 4) 更新日
const u=A.querySelector('.mz-upd');if(u){u.textContent='更新：2026/12/19';log.push('upd')}
return log.join(',')+' chars:'+T(A).replace(/\s/g,'').length;
})()
