(function(d){
  var out=[];var A=d.querySelector('article.wgmz');
  // band chart
  if(!d.querySelector('#mz-band-dmj')){
    var f=d.createElement('figure');f.id='mz-band-dmj';f.className='mz-band';
    f.setAttribute('style','margin:18px 0 22px;padding:16px 16px 12px;border:1px solid #d6dde7;background:#fff');
    f.innerHTML='<p class="mz-hbt" style="margin:0 0 12px!important;font-weight:700!important;color:#063067!important;font-size:15px!important;line-height:1.6!important">マーケティング職の求人の内訳<span style="white-space:nowrap">（11職種の合計＝100%）</span></p>'
    +'<div role="img" aria-label="マーケター（全般）41.9%、専門職10職種58.1%" style="display:flex;height:44px;width:100%">'
    +'<span style="flex:0 0 41.9%;background:#063067;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:17px;white-space:nowrap;font-family:\'Noto Sans JP\',sans-serif">41.9%</span>'
    +'<span style="flex:0 0 58.1%;background:#D6E6F5;color:#063067;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:17px;white-space:nowrap;font-family:\'Noto Sans JP\',sans-serif">58.1%</span></div>'
    +'<div style="display:flex;width:100%;margin-top:8px">'
    +'<p style="flex:0 0 41.9%;margin:0!important;font-size:13.5px!important;line-height:1.5!important;color:#063067!important;font-weight:700!important;padding-right:6px"><span style="white-space:nowrap">①マーケター</span><wbr><span style="white-space:nowrap">（全般）</span></p>'
    +'<p style="flex:0 0 58.1%;margin:0!important;font-size:13.5px!important;line-height:1.5!important;color:#063067!important;font-weight:700!important;padding-left:6px"><span style="white-space:nowrap">②〜⑪の</span><wbr><span style="white-space:nowrap">専門職10職種</span></p></div>'
    +'<figcaption class="mz-hbc" style="margin-top:10px">ホワイトグラッシーズ編集部集計（2026年11月時点で募集中の、マーケティング・デジタルマーケティング領域の求人）。専門職10職種の内訳は、次の図をご覧ください</figcaption>';
    var hb=d.querySelector('#mz-hb-digital-marketing-jobs-0');hb.parentNode.insertBefore(f,hb);out.push('band');
  }
  // ① section paragraph + card
  var lc=A.querySelector('a.mz-lc[href*="inhouse-marketer"]');
  if(lc){
    var p=lc.previousElementSibling;
    if(p&&p.tagName==='P'&&p.textContent.indexOf('全体像は')>=0){
      p.innerHTML='マーケター（全般）の仕事内容、必須条件、年収、専門職との違いは、<a href="/magazine/marketer-generalist/">マーケターの仕事内容と求められる人物像</a>で詳しくまとめています。マーケター（全般）と、ブランドマネージャーや販促、CRMなどの専門職を合わせた事業会社のマーケターの全体像は、<a href="/magazine/inhouse-marketer/">事業会社のマーケターの仕事内容と求められる人物像</a>へ。';out.push('p1');
    }
    lc.href='https://whiteglasses.co.jp/magazine/marketer-generalist/';
    lc.querySelector('img').src='https://cdn.peraichi.com/userData/6127196d-7288-470c-85bf-4ab80a000af9/img/2f49ab6f-1b5c-4fb1-99b3-6c0218b81974/card_marketer-generalist_v11_w720.jpg';
    var sp=lc.querySelectorAll('span > span');sp[1].textContent='マーケターの仕事内容と求められる人物像';sp[2].textContent='領域を絞らない「マーケター（全般）」の仕事内容、必須条件、年収、専門職との違いを、求人データで整理しています。';out.push('lc');
  }
  // related
  var ul=A.querySelector('.mz-related ul');
  if(ul&&!ul.querySelector('a[href*="marketer-generalist"]')){var li=d.createElement('li');li.innerHTML='<a href="/magazine/marketer-generalist/" data-wgo="1">マーケターの仕事内容と求められる人物像</a>';ul.insertBefore(li,ul.firstElementChild);out.push('rel');}
  return out.join(' ');
})
