// 2026-12-20 本文中に「年収相場」カード（aside.mz-salcard）を1つ入れる。marketer-salary への導線
// 置き場所：h2に「年収」を含む節があればその節の終わり（次のh2の直前）、なければ「よくある質問」のh2の直前
// 既に「あわせて読みたい」カード（a.mz-lc）で年収の記事を出している記事には入れない（重複になるため）
// 使い方：f=(0,eval)(await (await fetch('https://raw.githubusercontent.com/shiromeganesan/wg-site-assets/main/salcard_1220.js?'+Date.now())).text()); f(記事のdocument)
(function(){
var IMG='https://cdn.peraichi.com/userData/6127196d-7288-470c-85bf-4ab80a000af9/img/f58bdf64-044e-4745-ab01-523a09de5559/card_marketer-salary_v10_w720.jpg';
var H='<aside class="mz-salcard" data-wgsal="1" aria-label="あわせて読みたい：マーケターの年収相場"><a class="mz-salcard-a" href="https://whiteglasses.co.jp/magazine/marketer-salary/"><span class="mz-salcard-img"><img src="'+IMG+'" alt="" width="720" height="378" loading="lazy" decoding="async"></span><span class="mz-salcard-tx"><span class="mz-salcard-k">データで見る</span><span class="mz-salcard-t">マーケターの年収相場<span class="mz-nw">は中央値約540万円</span></span><span class="mz-salcard-s"><span class="mz-nw">年代別・職種別の</span><span class="mz-nw">データを見る</span></span></span></a></aside>';
return function(d){
var A=d.querySelector('article.wgmz');if(!A)return 'noart';
if(/\/magazine\/marketer-salary\/?$/.test((d.querySelector('link[rel=canonical]')||{}).href||''))return 'self';
if(A.querySelector('aside.mz-salcard'))return 'has';
if([].slice.call(A.querySelectorAll('a.mz-lc')).some(function(a){return /marketer-salary/.test(a.getAttribute('href')||'')}))return 'has-lc';// 既に「あわせて読みたい」カードがある記事には入れない
var hs=[].slice.call(A.querySelectorAll('h2'));
var sal=hs.filter(function(h){return /年収/.test(h.textContent)&&!/よくある質問/.test(h.textContent)})[0];
var tgt=null,why='';
if(sal){var i=hs.indexOf(sal);tgt=hs[i+1]||null;why='after-sal:'+(sal.id||'')}
if(!tgt){tgt=A.querySelector('h2#mz-faq')||hs.filter(function(h){return /よくある質問/.test(h.textContent)})[0];why='before-faq'}
if(!tgt)return 'notarget';
tgt.insertAdjacentHTML('beforebegin',H);
return 'add '+why+' before '+(tgt.id||tgt.textContent.slice(0,10));
};})()
