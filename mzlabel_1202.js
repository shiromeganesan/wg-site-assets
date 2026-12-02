(function(doc){
var n=0;
function tn(root){var w=doc.createTreeWalker(root,NodeFilter.SHOW_TEXT),o=[];while(w.nextNode())o.push(w.currentNode);return o;}
var roots=[].slice.call(doc.querySelectorAll('article.wgmz, .mz-zk, .mz-cards, .mz-card'));
roots.forEach(function(r){tn(r).forEach(function(t){var s=t.nodeValue,o=s;
 s=s.replace(/SEO・コンテンツ(?!マーケ)/g,'SEO・コンテンツマーケティング');
 s=s.replace('マーケター・デジタルマーケター、広告運用、SEO','マーケター（全般）、広告運用、SEO');
 if(s!==o){t.nodeValue=s;n++;}});});
// rail: inhouse link label
var z=0;[].slice.call(doc.querySelectorAll('.mz-zk a[href*="inhouse-marketer"]')).forEach(function(l){if(l.textContent.trim()==='事業会社のマーケター'){l.textContent='事業会社のマーケティング職';z++;}});
return 'text:'+n+' rail:'+z;
})
