(function(){
const C=window.__mkcfg;const fr=[...document.querySelectorAll('iframe')].find(f=>{try{return f.contentDocument.querySelector('article.wgmz')}catch(e){return false}});
const d=fr.contentDocument,A=d.querySelector('article.wgmz');const T=e=>e.textContent.replace(/[\u2060\u200b]/g,'');const log=[];
const CC='/magazine/career-change-to-ad-ops/';const LT='未経験からデジタルマーケティング業界へ転職するには？';
if(C.paraAppend){const p=[...A.querySelectorAll('p')].find(p=>T(p).includes(C.paraAppend.find));if(!p)log.push('para:miss');else if(p.querySelector('a[href*="career-change-to-ad-ops"]'))log.push('para:dup');else{p.insertAdjacentHTML('beforeend',C.paraAppend.html);log.push('para')}}
if(C.faq){const fq=A.querySelector('div.mz-faq');const p=[...fq.querySelectorAll(':scope>p')].find(p=>T(p).includes(C.faq.q));if(!p)log.push('faq:miss');else if(p.querySelector('a[href*="career-change-to-ad-ops"]'))log.push('faq:dup');else{p.insertAdjacentHTML('beforeend',C.faq.html);
 const s=[...d.querySelectorAll('script[type="application/ld+json"]')].find(s=>s.textContent.includes('FAQPage'));const j=JSON.parse(s.textContent);let ok=0;const walk=o=>{if(Array.isArray(o))o.forEach(walk);else if(o&&typeof o=='object'){if(o['@type']=='Question'&&o.name.includes(C.faq.q)){o.acceptedAnswer.text+=C.faq.text;ok++}Object.values(o).forEach(walk)}};walk(j);s.textContent=JSON.stringify(j);
 const disp=T(p).replace(/^.*?A\.\s*/s,'');const ldt=(JSON.stringify(j).match(new RegExp(C.faq.q.replace(/[？?]/g,'.')+'[^}]*"text":"([^"]*)"'))||[])[1];log.push('faq ld:'+ok+' match:'+(ldt===disp))}}
if(C.cta){const p=[...A.querySelectorAll('.mz-cta p')].find(p=>T(p).includes(C.cta.find));if(!p)log.push('cta:miss');else if(T(p).includes(C.cta.text))log.push('cta:dup');else{p.insertAdjacentText('beforeend',C.cta.text);log.push('cta')}}
if(C.wrap){const w=d.createTreeWalker(A,NodeFilter.SHOW_TEXT);let n,done=0;while((n=w.nextNode())&&!done){if(n.parentElement.closest('a,.mz-faq,script,style,h1,h2,h3,.mz-sum'))continue;const i=n.nodeValue.indexOf(C.wrap.text);if(i<0)continue;const r=n.splitText(i);r.splitText(C.wrap.text.length);const a=d.createElement('a');a.href=C.wrap.href;r.parentNode.insertBefore(a,r);a.appendChild(r);done=1}log.push('wrap:'+done)}
return log.join(',');
})()
