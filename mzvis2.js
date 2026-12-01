/* mzvis2 1202: table -> visual (vs cards / career path / ladder). Run in Peraichi editor: wgVis2(slug, doc) */
window.wgVis2=function(slug,d){
d=d||[...document.querySelectorAll('iframe')].map(function(f){try{return f.contentDocument}catch(e){return null}}).find(function(x){return x&&x.querySelector('article.wgmz')});
var art=d.querySelector('article.wgmz');var log=[];
var JOB={'customer-success':'カスタマーサクセス','inside-sales':'インサイドセールス','field-sales':'フィールドセールス','sales-promotion':'販促・プロモーション','crm-ma':'CRM・MA','brand-manager':'ブランドマネージャー','data-research':'データアナリスト・リサーチャー','growth-marketing':'グロースマーケティング・PMM','marketing-consultant':'マーケティングコンサルタント','seo-content':'SEO・コンテンツマーケティング','sns-marketing':'SNSマーケティング','ad-ops':'広告運用','account-planner':'アカウントプランナー','inhouse-marketer':'事業会社のマーケター'};
function T(el){var c=el.cloneNode(true);c.querySelectorAll('br').forEach(function(b){b.replaceWith(' ')});return c.textContent.replace(/[⁠​]/g,'').replace(/\s+/g,' ').trim()}
function E(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
function short(s){return s.replace(/（.*?）/g,'').trim()}
function paren(s){var m=s.match(/（(.*?)）/);return m?m[1]:''}
function wrap(tw,el){tw.parentNode.insertBefore(el,tw);var det=d.createElement('details');det.className='mz-numtbl';det.innerHTML='<summary>表で見る</summary>';tw.parentNode.insertBefore(det,tw);det.appendChild(tw)}
var tws=[...art.querySelectorAll('.mz-tw')].filter(function(t){return !t.closest('details,[data-vis]')});
tws.forEach(function(tw,ti){var tb=tw.querySelector('table');if(!tb)return;
 var hr=tb.querySelector('thead tr')||tb.querySelector('tr');var H=[...hr.children].map(T);
 var R=[...tb.querySelectorAll('tbody tr')].filter(function(r){return r!==hr}).map(function(r){return [...r.children].map(T)});
 var key=slug+'-v2-'+ti;if(d.querySelector('[data-vis="'+key+'"]'))return;
 var html='';var h0=H[0]||'';
 if(H.length===3&&(h0==='比べること'||h0==='')&&R.length>=2){
  var A=H[1],B=H[2];
  html='<div class="mz-vs"><p class="mz-vt">'+E(short(A))+'と'+E(short(B))+'の違い</p><div class="mz-vsg"><p class="mz-vsh">'+E(short(A))+(paren(A)?'<small>'+E(paren(A))+'</small>':'')+'</p><p class="mz-vsh b">'+E(short(B))+(paren(B)?'<small>'+E(paren(B))+'</small>':'')+'</p>'+
   R.map(function(r){return '<p class="mz-vsl">'+E(r[0])+'</p><p class="mz-vsa"><i>'+E(short(A))+'</i>'+E(r[1]||'')+'</p><p class="mz-vsb"><i>'+E(short(B))+'</i>'+E(r[2]||'')+'</p>'}).join('')+'</div></div>';
 }else if(h0==='進む先'&&JOB[slug]){
  html='<div class="mz-path"><p class="mz-vt">'+E(JOB[slug])+'の、その先のキャリア</p><p class="mz-pathn">'+E(JOB[slug])+'の経験</p><div class="mz-pathw">'+R.map(function(r){return '<div class="mz-pathc"><p class="mz-pathh">'+E(r[0])+'</p><p class="mz-pathb">'+E(r[1]||'')+'</p></div>'}).join('')+'</div></div>';
 }else if((h0==='段階'||h0==='順番')&&R.length>=2){
  html='<div class="mz-flow"><p class="mz-vt">経験を積む順番</p><div class="mz-flw">'+R.map(function(r,i){var extra='';for(var k=2;k<r.length;k++)if(r[k])extra+='<br>'+E(H[k])+'：'+E(r[k]);return '<div class="mz-flc'+(i===R.length-1?' hl':'')+'"><p class="mz-flh">'+E(r[0])+'</p><p class="mz-flb">'+E(r[1]||'')+extra+'</p></div>'}).join('')+'</div></div>';
 }else if(H.length===2&&h0==='人の手が減った作業'){
  var L1=R.map(function(r){return r[0]}).filter(Boolean),L2=R.map(function(r){return r[1]}).filter(Boolean);
  html='<div class="mz-vs mz-vs2"><p class="mz-vt">AIに移った作業と、人が決めること</p><div class="mz-vsg"><div class="mz-vsc"><p class="mz-vsh">'+E(H[0])+'</p><ul>'+L1.map(function(x){return '<li>'+E(x)+'</li>'}).join('')+'</ul></div><div class="mz-vsc b"><p class="mz-vsh b">'+E(H[1])+'</p><ul>'+L2.map(function(x){return '<li>'+E(x)+'</li>'}).join('')+'</ul></div></div></div>';
 }
 var CT={'原因':'「やめとけ」の原因と、転職で解決しやすいか','状態':'今の状態ごとの目安','見送りの理由':'見送りの理由と、準備でできること','型':'話し方の2つの型','書けないもの':'書けないものと、代わりに書くもの','社内での言い方':'社内の言い方を、社外で伝わる言い方に'};
 if(!html&&CT[h0]&&R.length>=2&&R.length<=6){var cls=R.length===2?'mz-trio mz-trio-2':R.length===4?'mz-trio mz-trio-4':R.length>=5?'mz-trio mz-trio-6':'mz-trio';
  html='<div class="'+cls+'"><p class="mz-vt">'+E(CT[h0])+'</p><div class="mz-trw">'+R.map(function(r,i){var b='';for(var k=1;k<r.length;k++)if(r[k])b+=(b?'<br>':'')+'<b>'+E(H[k])+'</b>：'+E(r[k]);return '<div class="mz-trc"><p class="mz-trn">'+(i+1)+'</p><p class="mz-trh">'+E(r[0])+'</p><p class="mz-trb">'+b+'</p></div>'}).join('')+'</div></div>'}
 if(!html&&h0==='ブロック'&&R.length>=2){html='<div class="mz-flow"><p class="mz-vt">職務経歴書の組み立て</p><div class="mz-flw">'+R.map(function(r,i){var extra='';for(var k=2;k<r.length;k++)if(r[k])extra+='<br>'+E(H[k])+'：'+E(r[k]);return '<div class="mz-flc'+(i===R.length-1?' hl':'')+'"><p class="mz-flh">'+E(r[0])+'</p><p class="mz-flb">'+E(r[1]||'')+extra+'</p></div>'}).join('')+'</div></div>'}
 if(!html)return;
 var tmp=d.createElement('div');tmp.innerHTML=html;var el=tmp.firstElementChild;el.setAttribute('data-vis',key);wrap(tw,el);log.push(ti+':'+el.className);
});
/* slug-specific extras */
if(slug==='ad-ops-ai-future'&&!d.querySelector('[data-vis="ad-ops-ai-future-v2-x1"]')){
 var p=[...art.querySelectorAll('p')].find(function(x){return T(x).indexOf('今の職場で意識して積める経験を3つに絞りました')>=0});
 if(p){var t2=d.createElement('div');t2.innerHTML='<div class="mz-trio" data-vis="ad-ops-ai-future-v2-x1"><p class="mz-vt">AIの時代に積んでおきたい3つの経験</p><div class="mz-trw"><div class="mz-trc"><p class="mz-trn">1</p><p class="mz-trh">作業の経験は手放さない</p><p class="mz-trb">入札やレポートの経験を土台に、前後の工程に関わりにいく</p></div><div class="mz-trc hl"><p class="mz-trn">2</p><p class="mz-trh">事業の数字で施策を決める</p><p class="mz-trb">売上・利益・継続率まで見て、予算配分を決める側に回る</p></div><div class="mz-trc"><p class="mz-trn">3</p><p class="mz-trh">AIで減らした作業を成果にする</p><p class="mz-trb">どの作業を、どれだけ短くして、空いた時間で何をしたかを書く</p></div></div></div>';p.insertAdjacentElement('afterend',t2.firstElementChild);log.push('x1:trio')}}
return slug+' '+(log.join(',')||'none');
};
