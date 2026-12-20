/* aio tools 1219 */
(function(){
function go(){try{
var box=document.querySelector('article.wgmz .mz-tool[data-tool]');if(!box||box.getAttribute('data-ready'))return;box.setAttribute('data-ready','1');
var slug=location.pathname.replace(/\/$/,'').split('/').pop();
function ev(step,extra){try{if(window.gtag){var o={article_slug:slug,tool:box.getAttribute('data-tool'),step:step};for(var k in extra)o[k]=extra[k];gtag('event','magazine_tool',o)}}catch(e){}}
function h(t,c,html){var e=document.createElement(t);if(c)e.className=c;if(html!=null)e.innerHTML=html;return e}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function yen(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,',')+'万円'}
function seg(name,opts,onpick){var w=h('div','mzt-q');w.appendChild(h('p','mzt-ql',esc(name)));var g=h('div','mzt-opts');g.setAttribute('role','group');g.setAttribute('aria-label',name);
 opts.forEach(function(o,i){var b=h('button','mzt-opt',esc(o.l));b.type='button';b.setAttribute('aria-pressed','false');b.onclick=function(){[].forEach.call(g.children,function(x){x.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed','true');onpick(i)};g.appendChild(b)});w.appendChild(g);return w}
var started=false;function first(){if(!started){started=true;ev('start')}}
var fb=box.querySelector('.mzt-fb');if(fb)fb.style.display='none';
var t=box.getAttribute('data-tool');
var HINT={salary:'選択肢をタップすると、その場で年収の目安に切り替わります（約10秒）',jobs:'3つの質問をタップで選ぶと、合いそうな職種が出ます（約10秒）',sns:'近いものをタップで選ぶと、年収の目安と次に進める道が出ます'}[t];if(HINT&&!box.querySelector('.mzt-hint'))box.appendChild(h('p','mzt-hint',esc(HINT)));

if(t==='salary'){
 var AG=[{l:'25〜27歳',m:500,lo:450,hi:560},{l:'28〜30歳',m:510,lo:480,hi:580},{l:'31〜34歳',m:610,lo:550,hi:700},{l:'35歳以上',m:650,lo:590,hi:760}];
 var JB=[{l:'事業会社のマーケター（経験者）',m:620,lo:550,hi:690},{l:'支援会社の営業・アカウントプランナー（経験者）',m:570,lo:500,hi:650},{l:'支援会社の広告運用・コンサルタント（経験者）',m:520,lo:460,hi:590},{l:'未経験から支援会社の営業・広告運用など',m:450,lo:420,hi:520}];
 var st={a:-1,j:-1,y:null};
 var sa=seg('① 入社するときの年齢',AG,function(i){st.a=i;first();draw()});sa.querySelector('.mzt-opts').classList.add('mzt-g2');box.appendChild(sa);
 box.appendChild(seg('② 目指す職種・経験',JB,function(i){st.j=i;first();draw()}));
 var iw=h('div','mzt-q');iw.appendChild(h('p','mzt-ql','③ 今の年収を入れる（任意）'));var ip=h('input','mzt-in');ip.type='number';ip.inputMode='numeric';ip.min='200';ip.max='3000';ip.step='10';ip.placeholder='例：480';ip.setAttribute('aria-label','今の年収（万円）');
 ip.oninput=function(){var v=parseInt(ip.value,10);st.y=(v>=150&&v<=3000)?v:null;if(st.y!=null)first();draw()};var ir=h('div','mzt-inrow');ir.appendChild(ip);ir.appendChild(h('span','mzt-unit','万円'));iw.appendChild(ir);box.appendChild(iw);
 var out=h('div','mzt-out');out.setAttribute('aria-live','polite');box.appendChild(out);var done=false;
 function bar(r,y){var mn=380,mx=800;function x(v){return Math.max(0,Math.min(100,(v-mn)/(mx-mn)*100))}
  var s='<div class="mzt-bar'+(y!=null?' mzt-hasy':'')+'"><span class="mzt-band" style="left:'+x(r.lo)+'%;width:'+(x(r.hi)-x(r.lo))+'%"></span><span class="mzt-med" style="left:'+x(r.m)+'%"></span>'+(y!=null?'<span class="mzt-you" style="left:'+x(y)+'%"></span><span class="mzt-youl'+(x(y)<10?' mzt-l':x(y)>90?' mzt-r':'')+'" style="left:'+x(y)+'%">今の年収</span>':'')+'</div>';return s}
 function where(r,y){if(y==null)return '';if(y<r.lo)return '今の年収は、この幅より下にあります。';if(y>r.hi)return '今の年収は、この幅より上にあります。転職で年収を上げるには、この幅で決まった方よりも大きい役割を任されることが前提になります。';return '今の年収は、この幅の中にあります。'}
 function card(title,r,y){return '<div class="mzt-card"><p class="mzt-ct">'+esc(title)+'</p><p class="mzt-cn">中央値 約'+yen(r.m)+'</p><p class="mzt-cr">ボリュームゾーン '+r.lo+'万〜'+yen(r.hi)+'</p>'+bar(r,y)+'<p class="mzt-cw">'+where(r,y)+'</p></div>'}
 function draw(){if(st.a<0&&st.j<0){var ex=1,ej=0;out.innerHTML='<div class="mzt-ex"><p class="mzt-exl">表示例：「'+esc(AG[ex].l)+'」「'+esc(JB[ej].l)+'」を選んだ場合</p>'+card(AG[ex].l+'で入社が決まった方',AG[ex],null)+card(JB[ej].l+'として入社が決まった方',JB[ej],null)+'</div>';return}var y=st.y,s='';
  if(st.a>=0)s+=card(AG[st.a].l+'で入社が決まった方',AG[st.a],y);
  if(st.j>=0)s+=card(JB[st.j].l+'として入社が決まった方',JB[st.j],y);
  s+='<p class="mzt-lg"><span class="mzt-lb"></span>ボリュームゾーン　<span class="mzt-lm"></span>中央値'+(y!=null?'　<span class="mzt-ly"></span>今の年収':'')+'</p>';
  s+='<p class="mzt-note">ホワイトグラッシーズの支援で入社が決まった方の、入社時の年収です（2022年10月〜2026年11月）。年齢と職種は別々に集計しているため、2つを掛け合わせた数字ではありません。市場全体の統計ではなく、関東圏・20代後半〜30代前半の方が中心です。</p>';
  if(st.a>=0&&st.j>=0){s+='<p class="mzt-next">この幅のどこで決まるかは、書類と面接で「入社後に任せられる役割」をどう伝えるかで変わります。今の経歴でどこを狙えるかは、<a href="/entry/?from=magazine-'+slug+'">キャリア設計面談</a>で一緒に整理できます。</p>';if(!done){done=true;ev('result',{age:AG[st.a].l,job:JB[st.j].l,with_salary:y!=null?'yes':'no'})}}
  out.innerHTML=s}
 draw();
}

if(t==='jobs'){
 var J={gen:['マーケター（全般）','領域を絞らず、集客から売上までのマーケティングを担う','marketer-generalist'],ap:['アカウントプランナー・広告営業','支援会社でクライアントの窓口に立ち、課題の整理から提案・進行までを受け持つ','account-planner'],ops:['広告運用','検索・SNS・動画などの広告を設定し、数字を見て改善する','ad-ops'],cons:['マーケティングコンサルタント','クライアントのマーケティングの課題を整理し、戦略と施策を設計する','marketing-consultant'],crm:['CRMマーケティング','メール・LINE・アプリなどで、顧客との関係を深めて売上につなげる','crm-ma'],growth:['グロース・プロダクトマーケティング','自社サービスの利用者と売上を、データと施策で伸ばす','growth-marketing'],brand:['ブランドマネージャー','ひとつのブランドの戦略と収益に責任を持つ','brand-manager'],promo:['販促・プロモーション・宣伝','キャンペーンや広告宣伝で、購入や来店につなげる','sales-promotion'],seo:['SEO・コンテンツマーケティング','検索や記事・動画のコンテンツで、見込み客を集める','seo-content'],sns:['SNSマーケティング','SNSで知ってもらい、好きになってもらい、購入につなげる','sns-marketing'],data:['データアナリスト・リサーチ','データ分析や調査で、マーケティングの判断材料をつくる','data-research'],pr:['広報・PR','メディアや社会との関係を築き、会社や商品の信頼を育てる','public-relations']};
 var Q=[{l:'今のお仕事に近いものは？',o:[{l:'支援会社で営業・プランナー',s:{ap:3,cons:2,gen:1}},{l:'広告運用・SEOなどの施策の実務',s:{ops:3,seo:2,growth:1,cons:1}},{l:'事業会社でマーケティング・販促',s:{gen:3,brand:2,promo:2,crm:1}},{l:'SNS・コンテンツの企画や制作',s:{sns:3,seo:2,brand:1}},{l:'データ分析・リサーチ',s:{data:3,growth:2,crm:1}},{l:'広報・PR',s:{pr:4,brand:1,sns:1}},{l:'広告・マーケティングは未経験',s:{ap:3,ops:1,promo:1},nov:1}]},
  {l:'これから力を入れたいことは？',o:[{l:'クライアントの課題を解く',s:{ap:2,ops:2,cons:3}},{l:'自社の商品・サービスを伸ばす',s:{gen:3,crm:2,growth:2,brand:2,promo:1}},{l:'ひとつの専門を深める',s:{seo:2,sns:2,data:2,ops:2,pr:1}}]},
  {l:'得意なことに近いのは？',o:[{l:'人と話して、提案・調整する',s:{ap:2,cons:2,pr:2,promo:1}},{l:'数字で仮説を立てて検証する',s:{ops:2,data:2,growth:2,crm:2}},{l:'企画を考え、言葉や表現にする',s:{brand:2,sns:2,promo:2,seo:1,pr:1}}]}];
 var pick=[-1,-1,-1];Q.forEach(function(q,qi){box.appendChild(seg((qi+1)+'．'+q.l,q.o,function(i){pick[qi]=i;first();draw()}))});
 var out=h('div','mzt-out');out.setAttribute('aria-live','polite');box.appendChild(out);var done=false;
 function draw(){if(pick.indexOf(-1)>=0){out.innerHTML='';return}var sc={},order=Object.keys(J);order.forEach(function(k){sc[k]=0});var nov=false;
  pick.forEach(function(p,qi){var o=Q[qi].o[p];if(o.nov)nov=true;for(var k in o.s)sc[k]+=o.s[k]});
  var top=order.slice().sort(function(a,b){return sc[b]-sc[a]||order.indexOf(a)-order.indexOf(b)}).slice(0,3);
  var s='<p class="mzt-rt">合いそうな職種</p><ol class="mzt-jobs">';top.forEach(function(k){s+='<li><a href="/magazine/'+J[k][2]+'/"><b>'+esc(J[k][0])+'</b><span>'+esc(J[k][1])+'</span></a></li>'});s+='</ol>';
  s+='<p class="mzt-next">必須条件の経験年数や、チャレンジしやすい人のモデルは、この記事の<a href="#mz7">職種ごとの必須条件の目安</a>で比べられます。</p>';
  if(nov)s+='<p class="mzt-next">業界未経験から応募できるマーケティング職の求人は8.0%です（2026年12月6日時点）。20代のうちは入り口が開いていますが、30代に入ってから業界も職種も未経験で目指す場合は、かなり厳しい道になります。詳しくは<a href="/magazine/career-change-to-ad-ops/">未経験からデジタルマーケティング業界に転職するには</a>にまとめています。</p>';
  s+='<p class="mzt-note">この結果は、各職種の仕事内容をもとにした編集部の目安です。求人データの集計ではありません。</p>';
  out.innerHTML=s;if(!done){done=true;ev('result',{top1:J[top[0]][0]})}
  [].forEach.call(out.querySelectorAll('.mzt-jobs a'),function(a,i){a.addEventListener('click',function(){ev('click',{rank:String(i+1),job:a.querySelector('b').textContent})})})}
}

if(t==='sns'){
 var P=[{l:'投稿の作成やアカウントの運用が中心',r:'運用・企画の求人：年収420万〜630万円',n:'次の一歩は、投稿の目的を決める企画と、反応を数字で振り返るところまで担当を広げることです。そのうえで、SNS広告から検索広告・動画広告へ広げる道（広告運用）も選べます。',a:[['広告運用の仕事内容','ad-ops']]},
  {l:'企画を立て、反応を数字で振り返っている',r:'運用・企画の求人：年収420万〜630万円／リーダー・責任者の求人：500万〜800万円',n:'SNSを手段のひとつとして、マーケティング全体を担う事業会社のマーケターに進む道と、支援会社で複数のクライアントの施策を率いる責任者に進む道があります。',a:[['マーケター（全般）の仕事内容','marketer-generalist']]},
  {l:'クライアントへの営業・提案をしている',r:'営業・提案の求人：年収500万〜700万円',n:'SNSに限らず、デジタル広告全体の提案に広げると、アカウントプランナー・広告営業の求人も視野に入ります。支援会社でSNSの企画・提案の責任者を目指す道もあります。',a:[['アカウントプランナー・広告営業の仕事内容','account-planner']]},
  {l:'チームや施策の責任者をしている',r:'リーダー・責任者の求人：年収500万〜800万円',n:'支援会社の責任者として範囲を広げる道と、事業会社でSNSを含むマーケティング全体を担う道があります。どちらも、チームで出した成果を数字で語れるかが問われます。',a:[['マーケター（全般）の仕事内容','marketer-generalist']]},
  {l:'個人のSNSを伸ばした（仕事では未経験）',r:'業界未経験から応募できるSNSの求人：7.1%',n:'仕事での経験がなくても、アカウントをどう伸ばしたかを数字で説明できると、選考で評価されることがあります。フォロワー数だけでなく、企画の考え方と振り返りの仕方まで話せるように整理しておきます。',a:[['未経験からデジタルマーケティング業界に転職するには','career-change-to-ad-ops']]}];
 var out=h('div','mzt-out');out.setAttribute('aria-live','polite');
 box.appendChild(seg('今のSNSの経験に近いものは？',P,function(i){first();var p=P[i];var s='<div class="mzt-card"><p class="mzt-ct">'+esc(p.l)+'</p><p class="mzt-cr">'+esc(p.r)+'</p><p class="mzt-cw">'+esc(p.n)+'</p></div>';
  s+='<p class="mzt-next">'+p.a.map(function(x){return '<a href="/magazine/'+x[1]+'/">'+esc(x[0])+'</a>'}).join('　')+'</p>';
  s+='<p class="mzt-note">年収と割合は、ホワイトグラッシーズが紹介できるSNSマーケティングの求人（2026年12月6日時点）をもとにしています。年収は求人に書かれた金額の中央値（下限〜上限）です。</p>';
  out.innerHTML=s;ev('result',{choice:p.l})}));
 box.appendChild(out);
}
}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go();setTimeout(go,1500)})();
