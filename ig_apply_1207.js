window.__igApply=function(d,ops){var o=[];var A=d.querySelector('article.wgmz');if(!A)return 'noart';
function nt(s){return (s||'').replace(/[\s⁠​ ]/g,'')}
var cands=[].filter.call(A.querySelectorAll('h2,h3,p,li,dt,dd'),function(p){return !p.closest('.mz-toc,nav,.mz-faq,.ig,.mz-related,.mz-cmt,.mz-mid,.mz-sum')});
ops.forEach(function(op){var key=nt(op.at);var t=cands.filter(function(p){return nt(p.textContent).indexOf(key)===0});if(t.length!==1)t=cands.filter(function(p){return nt(p.textContent).indexOf(key)>=0});
 if(t.length<1){o.push(op.id+':noanchor');return}t=t[0];
 var old=A.querySelector('[data-ig="'+op.id+'"]');if(old)old.remove();
 var w=d.createElement('div');w.innerHTML=op.html;var e=w.firstElementChild;
 if(t.tagName==='LI'){t=t.closest('ul,ol')||t}
 if(op.pos==='before')t.before(e);else t.after(e);
 if(op.replace_list&&/ig-chk/.test(op.html)){var n=e.nextElementSibling,k=0;while(n&&k<4&&!/^H2$/.test(n.tagName)){if((n.tagName==='UL'||n.tagName==='OL')&&!n.className){n.remove();o.push(op.id+':rmlist');break}n=n.nextElementSibling;k++}}
 o.push(op.id+':ok')});
return o.join(' ')};
