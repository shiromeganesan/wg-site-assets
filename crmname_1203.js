(function(doc){
var roots=[].slice.call(doc.querySelectorAll('article.wgmz, .mz-zk, .mz-cards, .mz-card, .mz-side, .mz-rail'));if(!roots.length)return'noroot';
var log={};function L(k){log[k]=(log[k]||0)+1}
var J='(?:<wbr[^>]*>|[\\u2060\\u200b])*';
function esc(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');}
function rx(f){return new RegExp(f.split('').map(esc).join(J),'g');}
function N(s){return (s||'').replace(/[\s⁠​]/g,'');}
var P=[
['CRMマーケティング・MAの仕事内容と求められる人物像','CRMマーケティングの仕事内容と求められる人物像'],
['CRMマーケティング・MAの仕事内容','CRMマーケティングの仕事内容'],
['⑤ CRM・MA（マーケティングオートメーション）','⑤ CRMマーケティング（MAツールの運用を含む）'],
['CRM・MA（マーケティングオートメーション）','CRMマーケティング（MAツールの運用を含む）'],
['職種名からCRM・MAにあたる求人を選び','職種名から「CRMマーケター」「CRMプランナー」「MA担当」などにあたる求人を「CRMマーケティング」としてまとめ'],
['職種名からCRM・MAにあたる求人を選んで','職種名から「CRMマーケター」「CRMプランナー」「MA担当」などにあたる求人を「CRMマーケティング」として選んで'],
['CRM・MAにあたる求人）','CRMマーケティングにあたる求人）'],
['CRM・MAの、その先のキャリア','CRMマーケティングの、その先のキャリア'],
['CRM・MAの年収','CRMマーケティングの年収'],
['CRM・MAの求人','CRMマーケティングの求人'],
['CRM・MAの仕事','CRMマーケティングの仕事'],
['CRM・MA、グロース','CRMマーケティング、グロース'],
['やCRM・MAへ','やCRMマーケティングへ'],
['広告運用、CRM・MA、SEO','広告運用、CRMマーケティング、SEO'],
['CRM・MA（1.8%）','CRMマーケティング（1.8%）'],
['CRM・MA（47.7%）','CRMマーケティング（47.7%）'],
['⑤ CRM・MA','⑤ CRMマーケティング']];
roots.forEach(function(root){
 // phrase replacements on deepest containing elements
 P.forEach(function(pr){var f=N(pr[0]);var els=[root].concat([].slice.call(root.querySelectorAll('*'))).filter(function(e){return !/^(SCRIPT|STYLE)$/.test(e.tagName)&&N(e.textContent).indexOf(f)>=0&&![].slice.call(e.children).some(function(c){return N(c.textContent).indexOf(f)>=0})});
  els.forEach(function(e){var h=e.innerHTML,n=h.replace(rx(pr[0]),pr[1]);if(n!==h){e.innerHTML=n;L(pr[0].slice(0,12))}})});
 // exact labels
 [].slice.call(root.querySelectorAll('a,span,div,p,th,td,li,b')).forEach(function(e){if(e.children.length&&!(e.children.length===1&&e.children[0].tagName==='B'))return;
  if(e.children.length===1){var t=e.lastChild;if(t&&t.nodeType===3&&N(t.nodeValue)==='CRM・MA'){t.nodeValue='CRMマーケティング';L('chip')}return}
  if(N(e.textContent)==='CRM・MA'){e.textContent='CRMマーケティング';L('label')}});
});
// crm-ma h1
var h1=doc.querySelector('article.wgmz h1.mz-title');
if(h1&&/CRMマーケティング・MAの仕事内容/.test(N(h1.textContent))){var sub=h1.querySelector('.mz-h1sub');var s=sub?sub.outerHTML:'';h1.removeAttribute('data-ph');h1.innerHTML='CRMマーケティングの仕事内容と求められる人物像'+s;L('h1')}
// JSON-LD
[].slice.call(doc.querySelectorAll('script[type="application/ld+json"]')).forEach(function(sc){var t=sc.textContent,o=t;P.forEach(function(pr){t=t.split(pr[0]).join(pr[1])});if(t!==o){sc.textContent=t;L('ld')}});
return JSON.stringify(log);})
