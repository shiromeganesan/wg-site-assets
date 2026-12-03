(function(d){var o=[];d.querySelectorAll('.mz-zk-saas').forEach(function(b){
var p=b.querySelector('.mz-zk-p');if(p&&p.textContent.indexOf('6職種')<0){p.textContent='求人データの集計に、業界出身のコンサルタントの知見を重ねて、SaaS企業の主な6職種の仕事内容・必須条件・年収をまとめています。';o.push('p')}
if(!b.querySelector('a.mz-zk-btn')){var lh=b.querySelector('.mz-zk-lh');var a=d.createElement('a');a.className='mz-zk-btn';a.href='https://whiteglasses.co.jp/magazine/saas-jobs/';a.textContent='6職種の一覧を見る';lh.parentNode.insertBefore(a,lh);o.push('btn')}
var ul=b.querySelector('ul');[['product-manager','プロダクトマネージャー'],['business-planning','事業企画'],['corporate-planning','経営企画']].forEach(function(x){if(!ul.querySelector('a[href*="/magazine/'+x[0]+'/"]')){var li=d.createElement('li');li.innerHTML='<a href="https://whiteglasses.co.jp/magazine/'+x[0]+'/">'+x[1]+'</a>';ul.appendChild(li);o.push(x[0])}});
var can=((d.querySelector('link[rel=canonical]')||{}).href||'');ul.querySelectorAll('a').forEach(function(a){var m=a.getAttribute('href').match(/magazine\/([^\/]+)\//);if(m&&can.indexOf('/magazine/'+m[1]+'/')>=0)a.classList.add('mz-cur')});
});return o.join(',')||'nochange'})
