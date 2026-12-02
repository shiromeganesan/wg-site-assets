(function(doc){
var a=doc.querySelector('article.wgmz');if(!a)return'noart';if(a.getAttribute('data-f1203'))return'already';
var log=[];
function esc(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');}
function rx(f){return new RegExp(f.split('').map(esc).join('(?:<wbr>|[\\u2060\\u200b])*'),'g');}
function R(el,f,t){if(!el)return 0;var h=el.innerHTML,n=h.replace(rx(f),t);if(n!==h){el.innerHTML=n;return 1}return 0}
function norm(s){return (s||'').replace(/[⁠​\s]/g,'');}
function byText(sel,t){return [].slice.call(a.querySelectorAll(sel)).filter(function(e){return norm(e.textContent).indexOf(norm(t))>=0});}
// 1) model-case table: restore job-name column in ①〜⑪ order
var tw=[].slice.call(a.querySelectorAll('div.mz-tw')).find(function(d){var t=d.querySelector('table[data-wide]');return t&&/経験年数の目安/.test(t.textContent)&&d.firstChild&&d.firstChild.nodeName!=='TABLE'});
if(tw){var tb=tw.querySelector('table');while(tw.firstChild&&tw.firstChild!==tb)tw.removeChild(tw.firstChild);
 var names=['① マーケター（全般）','② アカウントプランナー・広告営業','③ 広告運用','④ マーケティングコンサルタント','⑤ CRM・MA','⑥ グロース・プロダクトマーケティング','⑦ ブランドマネージャー','⑧ 販促・プロモーション・宣伝','⑨ SEO・コンテンツマーケティング','⑩ SNSマーケティング','⑪ データアナリスト・リサーチ'];
 var rows=[].slice.call(tb.tBodies[0].rows);
 if(rows.length===11&&rows[0].cells.length===3){var ord=[3,0,1,2,4,5,6,7,8,9,10];var body=tb.tBodies[0];
  ord.forEach(function(ix,k){var r=rows[ix];var th=doc.createElement('th');th.setAttribute('scope','row');th.setAttribute('data-wgo','1');th.textContent=names[k];r.insertBefore(th,r.firstChild);body.appendChild(r);});
  var hr=tb.tHead.rows[0];var h0=doc.createElement('th');h0.setAttribute('data-wgo','1');h0.textContent='職種';hr.insertBefore(h0,hr.firstChild);log.push('table');}
 else log.push('table-shape?'+rows.length);}
// 2) group box redesign
var grw=a.querySelector('.mz-grw');
if(grw){var box=grw.parentElement;var fln=box.querySelector('.mz-fln');if(fln)fln.remove();
 var chip=function(n,t){return '<span class="mz-g2chip" style="font-size:13.5px!important;line-height:1.5!important"><b style="font-weight:700!important;margin-right:5px">'+n+'</b>'+t+'</span>'};
 var html='<p class="mz-g2lab" style="font-size:12.5px!important;color:#5b6b85!important;font-weight:700!important;letter-spacing:.08em;margin:0 0 8px!important">ゼネラリスト（全般）</p><div class="mz-g2gen"><p class="mz-g2n"><span style="white-space:nowrap!important;font-size:28px!important;font-weight:700!important;line-height:1!important;color:#fff!important">41.9<small style="font-size:14px!important">%</small></span></p><div><p class="mz-g2t" style="white-space:nowrap!important;line-height:1.5!important;font-size:16.5px!important;font-weight:700!important;color:#fff!important;margin:0!important">① マーケター（全般）</p><p class="mz-g2s" style="font-size:13px!important;color:#D6E6F5!important;line-height:1.6!important;margin:2px 0 0!important">職種名が「マーケター」「デジタルマーケター」「マーケティング担当」など。事業会社が中心</p></div></div>'+
 '<p class="mz-g2lab mz-g2lab2" style="font-size:12.5px!important;color:#5b6b85!important;font-weight:700!important;letter-spacing:.08em;margin:18px 0 8px!important">スペシャリスト（専門）</p><div class="mz-g2cols">'+
 '<div class="mz-g2col"><p class="mz-g2ch" style="font-size:12.5px!important;color:#5b6b85!important;font-weight:700!important;margin:0 0 8px!important">支援会社で多い</p>'+chip('②','アカウントプランナー・<wbr>広告営業')+chip('③','広告運用')+chip('④','マーケティング<wbr>コンサルタント')+'</div>'+
 '<div class="mz-g2col"><p class="mz-g2ch" style="font-size:12.5px!important;color:#5b6b85!important;font-weight:700!important;margin:0 0 8px!important">事業会社で多い</p>'+chip('⑤','CRM・MA')+chip('⑥','グロース・<wbr>プロダクト<wbr>マーケティング')+chip('⑦','ブランドマネージャー')+chip('⑧','販促・<wbr>プロモーション・<wbr>宣伝')+'</div>'+
 '<div class="mz-g2col"><p class="mz-g2ch" style="font-size:12.5px!important;color:#5b6b85!important;font-weight:700!important;margin:0 0 8px!important">どちらにもある</p>'+chip('⑨','SEO・<wbr>コンテンツ<wbr>マーケティング')+chip('⑩','SNSマーケティング')+chip('⑪','データアナリスト・<wbr>リサーチ')+'</div></div>'+
 '<p class="mz-g2foot" style="font-size:12px!important;color:#5b6b85!important;margin:10px 0 0!important">割合は求人に占める割合（2026年11月、編集部集計）</p>';
 var nw=doc.createElement('div');nw.className='mz-g2';nw.innerHTML=html;grw.replaceWith(nw);
 var css=doc.getElementById('mz-g2-css')||doc.createElement('style');css.id='mz-g2-css';
 css.textContent='html body article.wgmz .mz-g2{margin:6px 0 0}html body article.wgmz .mz-g2 p{margin:0!important;line-height:1.6!important}'+
 'html body article.wgmz .mz-g2lab{font-size:12.5px!important;letter-spacing:.08em;color:#5b6b85!important;font-weight:700!important;margin:0 0 8px!important}html body article.wgmz .mz-g2lab2{margin-top:18px!important}'+
 'html body article.wgmz .mz-g2gen{background:#063067;color:#fff;padding:14px 18px;display:flex;align-items:center;gap:16px}'+
 'html body article.wgmz .mz-g2n{flex:0 0 auto;word-break:keep-all!important;font-size:30px!important;font-weight:700!important;line-height:1!important;white-space:nowrap;color:#fff!important;font-family:"Noto Sans JP",sans-serif!important}html body article.wgmz .mz-g2n small{font-size:15px}'+
 'html body article.wgmz .mz-g2t{font-size:16.5px!important;font-weight:700!important;color:#fff!important}html body article.wgmz .mz-g2s{font-size:13px!important;color:#D6E6F5!important;margin-top:2px!important}'+
 'html body article.wgmz .mz-g2cols{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px}html body article.wgmz .mz-g2col{background:#f4f7fb;padding:12px}'+
 'html body article.wgmz .mz-g2ch{font-size:12.5px!important;color:#5b6b85!important;font-weight:700!important;margin:0 0 8px!important}'+
 'html body article.wgmz .mz-g2chip{display:block;background:#fff;border:1px solid #d6dde7;font-size:13.5px;line-height:1.5;padding:7px 9px;margin:0 0 6px;color:#063067}html body article.wgmz .mz-g2chip:last-child{margin-bottom:0}html body article.wgmz .mz-g2chip b{font-weight:700;margin-right:5px}'+
 'html body article.wgmz .mz-g2foot{font-size:12px!important;color:#5b6b85!important;margin-top:10px!important}'+
 '@media(max-width:768px){html body article.wgmz .mz-g2cols{grid-template-columns:1fr}html body article.wgmz .mz-g2gen{padding:14px 14px;gap:12px}html body article.wgmz .mz-g2n{font-size:26px!important}}';
 if(!css.parentNode)nw.parentElement.insertBefore(css,nw);log.push('grw');}
// 3) KPI label
var kl=byText('.mz-kpil','マーケター（全般）の募集')[0];if(kl){kl.textContent='マーケター（全般）の募集（「マーケター」「デジタルマーケター」「マーケティング担当」など）';log.push('kpi');}
// 4) career path cards
byText('p.mz-pathb','マーケティングコンサルタントや事業会社のマーケターへ').forEach(function(e){e.textContent='提案の経験を土台に、マーケティングコンサルタントやマーケター（全般）へ';log.push('p1')});
byText('p.mz-pathb','複数の手段を組み合わせる事業会社のマーケターへ').forEach(function(e){e.textContent='一つの手段を深めたあとに、複数の手段を組み合わせるマーケター（全般）へ';log.push('p2')});
byText('p.mz-pathh','事業会社のマーケターから').forEach(function(e){e.textContent='マーケター（全般）から';log.push('p3')});
// 5) related card description
[].slice.call(a.querySelectorAll('p,div,span')).filter(function(e){return !e.children.length&&/デジタルだけではない「事業会社のマーケター」の仕事内容/.test(norm(e.textContent))}).forEach(function(e){e.textContent='マーケター（全般）とブランド・販促・CRMなどの専門職をまとめて、事業会社のマーケティング職の仕事内容、必須条件、人物像を求人から整理しています。';log.push('card')});
// 6) CTA wording
[].slice.call(a.querySelectorAll('p')).forEach(function(p){if(R(p,'広告運用やアカウントプランナー、事業会社のマーケターなど','広告運用やアカウントプランナー、デジタルマーケターなど'))log.push('cta1');if(R(p,'広告運用、アカウントプランナー、事業会社のマーケターなど','広告運用、アカウントプランナー、デジタルマーケターなど'))log.push('cta2');});
// also CTA outside article (section CTA)
// 7) FAQ
var fq=a.querySelector('.mz-faq');
if(fq){var q1=fq.querySelector('p');R(q1,'求人の41.9%は領域を絞らない「マーケター」の募集でした。','求人の41.9%は、「マーケター」「デジタルマーケター」など領域を絞らない募集（マーケター（全般））でした。');
 var np=doc.createElement('p');np.setAttribute('data-wgo','1');
 var QA='デジタルマーケターとは、どんな職種ですか？',AA='求人で「デジタルマーケター」と書かれる募集の多くは、広告、SEO、SNS、CRMなどのデジタルの手段を組み合わせて、集客から売上までを動かす職種です。この記事では、担当する手段を絞らない募集として①マーケター（全般）に含めています。必須条件では「戦略・企画」の経験（43.0%）が「広告」の経験（35.3%）を上回り、手段を選んで計画を立てる力が求められています。';
 np.innerHTML='<b>Q. '+QA+'</b><br>A. '+AA;var ps=fq.querySelectorAll('p');fq.insertBefore(np,ps[1]||null);log.push('faq');
 [].slice.call(doc.querySelectorAll('script[type="application/ld+json"]')).forEach(function(s){try{var d=JSON.parse(s.textContent);var g=d['@graph']||[d];g.forEach(function(x){if(x['@type']==='FAQPage'){var m=x.mainEntity;m[0].acceptedAnswer.text=m[0].acceptedAnswer.text.replace('求人の41.9%は領域を絞らない「マーケター」の募集でした。','求人の41.9%は、「マーケター」「デジタルマーケター」など領域を絞らない募集（マーケター（全般））でした。');if(!m.some(function(q){return q.name===QA}))m.splice(1,0,{'@type':'Question',name:QA,acceptedAnswer:{'@type':'Answer',text:AA}});log.push('ld')}});s.textContent=JSON.stringify(d);}catch(e){log.push('lderr')}});}
a.setAttribute('data-f1203','1');return log.join(',');
})
