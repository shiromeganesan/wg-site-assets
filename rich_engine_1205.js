(function(C){return function(d){var o=[];var A=d.querySelector('article.wgmz');if(!A)return 'noart';
function el(h){var t=d.createElement('div');t.innerHTML=h;return t.firstElementChild}
function nt(s){return (s||'').replace(/[\s⁠​]/g,'')}
function P(re){return [].find.call(A.querySelectorAll('p,li,h2,h3'),function(p){return !p.closest('.mz-toc,nav,.mz-cmt,.mz-faq')&&re.test(nt(p.textContent))})}
function rx(s){return new RegExp(s)}
function has(w){return !!A.querySelector('.mz-cmt .mz-corow a[href*="/member/'+w+'/"]')}
// text replacements
(C.rep||[]).forEach(function(r){var hit=0;var pat=new RegExp(r[0].split('').map(function(c){return c.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}).join('(?:<[^>]+>|\u2060|\u200b)*'),'g');[].forEach.call(A.querySelectorAll('p,li,td'),function(p){if(nt(p.textContent).indexOf(nt(r[0]))>=0){var h=p.innerHTML.replace(pat,r[1]);if(h!==p.innerHTML){p.innerHTML=h;hit++}}});o.push('rep'+hit)});
// remove paragraphs
(C.del||[]).forEach(function(s){var p=P(rx(s));if(p){p.remove();o.push('del')}else o.push('del0')});
// kpi
if(C.kpi&&!A.querySelector('.mz-kpi')){var t=P(rx(C.kpi.at));if(t){(C.kpi.before?t.before(el(C.kpi.html)):t.after(el(C.kpi.html)));o.push('kpi')}else o.push('kpi0')}
// cards
(C.cards||[]).forEach(function(c){if(c.once&&has(c.w)&&!c.allowRepeat){o.push('c-skip-'+c.w);return}var t=P(rx(c.at));if(!t){o.push('c0-'+c.w);return}var e=el(c.html);if(c.before)t.before(e);else t.after(e);o.push('c-'+c.w)});
// faq
if(C.faq&&!A.querySelector('.mz-faq')){var h=[].find.call(A.querySelectorAll('h2'),function(x){return /関連する支援エピソード/.test(x.textContent)});if(h){h.before(el(C.faq.h2));h.before(el(C.faq.div));o.push('faq')}
 var toc=A.querySelector('.mz-toc');if(toc){var lis=[].slice.call(toc.querySelectorAll('li'));var lr=lis.find(function(l){return /関連する支援エピソード/.test(l.textContent)});if(lr&&!/よくある質問/.test(toc.textContent)){var nl=lr.cloneNode(true);var a=nl.querySelector('a');if(a){a.setAttribute('href','#mz-faq');a.textContent='よくある質問'}else nl.textContent='よくある質問';lr.before(nl);o.push('toc')}}}
// contrib
if(C.contrib){var oc=A.querySelector('#mz-contrib');if(oc){oc.replaceWith(el(C.contrib));o.push('contrib')}}
// ld
d.querySelectorAll('script[type="application/ld+json"]').forEach(function(s){var t=s.textContent;if(t.indexOf('Article')<0)return;try{var j=JSON.parse(t)}catch(e){o.push('ldparse');return}
 var g=j['@graph']||[j];var art=g.find(function(x){return x['@type']==='Article'});if(!art)return;
 art.contributor=C.people;art.dateModified=C.iso;
 if(C.faqld){var f=g.find(function(x){return x['@type']==='FAQPage'});if(!f){var nf={"@type":"FAQPage","@id":C.url+'#faq',"mainEntity":C.faqld.map(function(q){return {"@type":"Question","name":q[0],"acceptedAnswer":{"@type":"Answer","text":q[1]}}})};if(j['@graph'])j['@graph'].push(nf);else {j={"@context":"https://schema.org","@graph":[j,nf]}}o.push('faqld')}}
 s.textContent=JSON.stringify(j);o.push('ld')});
if(C.read){var rd=A.querySelector('.mz-read');if(rd){var w2=d.createTreeWalker(rd,NodeFilter.SHOW_TEXT),n2;while(n2=w2.nextNode())n2.nodeValue=n2.nodeValue.replace(/約\d+分/,'約'+C.read+'分');o.push('read')}}
var u=A.querySelector('.mz-upd');if(u){u.textContent='更新：'+C.date;o.push('upd')}else o.push('noupd');
return o.join(',')}})
