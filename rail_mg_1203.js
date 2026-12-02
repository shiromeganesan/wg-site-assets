(function(d){
  var out=[];var A=d.querySelector('article.wgmz');if(!A)return 'noart';
  var me=((d.querySelector('#wg-bc')||{}).innerHTML||'');
  // 1) rail job-dex list
  d.querySelectorAll('.mz-zk:not(.mz-zk-saas) ul').forEach(function(ul){
    if(!ul.querySelector('a[href*="/magazine/marketer-generalist/"]')){
      var li=d.createElement('li');li.innerHTML='<a href="https://whiteglasses.co.jp/magazine/marketer-generalist/">マーケター（全般）</a>';ul.insertBefore(li,ul.firstElementChild);out.push('zk+');
    }
    ul.querySelectorAll('a[href*="/magazine/inhouse-marketer/"]').forEach(function(a){if(a.textContent.trim()!=='事業会社のマーケター'){a.textContent='事業会社のマーケター';out.push('zkinh');}});
    ul.querySelectorAll('a').forEach(function(a){var t=a.textContent.trim();if(t==='SEO・コンテンツ'){a.textContent='SEO・コンテンツマーケティング';out.push('seo');}if(t==='CRM・MA'){a.textContent='CRMマーケティング';out.push('crm');}});
  });
  // cur mark on own page
  var can=(d.querySelector('link[rel=canonical]')||{}).href||location.href;
  // 2) link texts to inhouse
  var OLD='事業会社のマーケティング職の仕事内容と求められる人物像',NEW='事業会社のマーケターの仕事内容と求められる人物像';
  var w=d.createTreeWalker(A,NodeFilter.SHOW_TEXT),n,c=0;
  while(n=w.nextNode()){ if(n.nodeValue.indexOf(OLD)>=0 && n.parentElement.closest('a[href*="inhouse-marketer"], .mz-lc, .mz-related, .mz-card, .mz-ct, li')){n.nodeValue=n.nodeValue.split(OLD).join(NEW);c++;} }
  out.push('txt'+c);
  // rkmap titles
  d.querySelectorAll('.mz-rkmap a[href*="inhouse-marketer"]').forEach(function(a){a.textContent='事業会社のマーケターの仕事内容と求められる人物像。インハウスマーケターの求人で見る、デジタルだけではない仕事';});
  d.querySelectorAll('.mz-rkmap a[href*="crm-ma"]').forEach(function(a){a.textContent='CRMマーケティングの仕事内容と求められる人物像。求人で見る、顧客データで関係を育てる仕事';});
  var rk=d.querySelector('.mz-rkmap');
  if(rk&&!rk.querySelector('a[href*="marketer-generalist"]')){var a=d.createElement('a');a.href='https://whiteglasses.co.jp/magazine/marketer-generalist/';a.setAttribute('data-img','https://cdn.peraichi.com/userData/6127196d-7288-470c-85bf-4ab80a000af9/img/2f49ab6f-1b5c-4fb1-99b3-6c0218b81974/card_marketer-generalist_v11_w720.jpg');a.textContent='マーケターの仕事内容と求められる人物像。求人で見る、領域を絞らない「マーケター（全般）」';rk.appendChild(a);out.push('rk+');}
  return out.join(' ');
})
