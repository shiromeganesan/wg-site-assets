(async function(slug,doc){var d=doc;if(!d){d=[...document.querySelectorAll('iframe')].map(function(f){try{return f.contentDocument}catch(e){return null}}).find(function(x){return x&&x.querySelector('article.wgmz')})}
if(!window.__mzv){window.__mzv=await (await fetch('https://shiromeganesan.github.io/wg-site-assets/mzvis_20261201.json?c='+Date.now())).json()}
var ops=window.__mzv[slug]||[];var art=d.querySelector('article.wgmz');var N=function(s){return (s||'').replace(/[\s⁠​]/g,'')};var log=[];
ops.forEach(function(o,i){var key=slug+'-'+i;if(d.querySelector('[data-vis="'+key+'"]')){log.push(i+':exists');return}
var p=[...art.querySelectorAll('p')].find(function(x){return N(x.textContent).indexOf(N(o.find))>=0&&!x.closest('[data-vis]')});if(!p){log.push(i+':notfound');return}
var tmp=d.createElement('div');tmp.innerHTML=o.html;var el=tmp.firstElementChild;el.setAttribute('data-vis',key);
if(o.where==='ba'){var tw=p.nextElementSibling;while(tw&&!tw.matches('.mz-tw'))tw=tw.nextElementSibling;if(!tw){log.push(i+':notw');return}tw.parentNode.insertBefore(el,tw);var det=d.createElement('details');det.className='mz-numtbl';det.innerHTML='<summary>表で見る</summary>';tw.parentNode.insertBefore(det,tw);det.appendChild(tw)}
else p.insertAdjacentElement('afterend',el);
(o.hide||[]).forEach(function(h){var x=[...art.querySelectorAll('li,p')].find(function(y){return N(y.textContent).indexOf(N(h))===0&&!y.closest('[data-vis]')});if(!x)return;var c=x.tagName==='LI'?x.closest('ul,ol'):x;if(c&&!c.closest('[data-vis]'))c.remove()});
log.push(i+':ok')});return slug+' '+log.join(',')})
