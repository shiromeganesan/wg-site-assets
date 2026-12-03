(function(d){var o=[];var j=d.querySelector('#mk-jobs');if(!j)return 'nojobs';
var box=[...j.querySelectorAll('.mk-box')].find(b=>/事業とプロダクトの職種/.test(b.textContent));
if(box){var lis=box.querySelectorAll('li');var L=function(li,u,t){if(!li.querySelector('a[href="'+u+'"]')){li.insertAdjacentHTML('beforeend','<br><a class="mk-link" href="'+u+'">職種図鑑：'+t+'</a>');o.push(u.split('/')[2])}};
lis.forEach(function(li){var t=li.textContent;if(/^事業企画/.test(t))L(li,'/magazine/business-planning/','事業企画');else if(/^プロダクトマネージャー/.test(t))L(li,'/magazine/product-manager/','プロダクトマネージャー');else if(/経営企画/.test(t))L(li,'/magazine/corporate-planning/','経営企画')})}
var p=[...j.querySelectorAll('p')].find(p=>/職種図鑑」で詳しく紹介しています/.test(p.textContent));if(p&&!p.querySelector('a[href="/magazine/saas-jobs/"]')){p.insertAdjacentHTML('beforeend','6職種の違いと年収は、<a class="mk-link" href="/magazine/saas-jobs/">SaaSの職種一覧</a>で比べています。');o.push('hub')}
return o.join(',')||'nochange'})
