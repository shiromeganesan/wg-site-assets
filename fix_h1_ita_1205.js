(function(d){var o=[];var IB='<span style="display:inline-block">';
var h=d.querySelector('article.wgmz h1');if(h&&/支援会社（広告代理店など）へ/.test(h.textContent)&&location.pathname.indexOf('2493075')>=0){var sub=h.querySelector('.mz-h1sub');var s=sub?sub.outerHTML:'';h.innerHTML='事業会社のマーケターが、'+IB+'支援会社</span>'+IB+'（広告代理店など）へ</span>'+IB+'転職するのはあり？</span>'+s;o.push('h1')}
d.querySelectorAll('a.mz-card[href="/magazine/inhouse-to-agency/"] .mz-ct').forEach(function(p){p.innerHTML='事業会社のマーケターが、<br/>'+IB+'支援会社</span>'+IB+'（広告代理店など）へ</span><br/>'+IB+'転職するのはあり？</span>';o.push('card')});
return o.join(',')||'none'})
