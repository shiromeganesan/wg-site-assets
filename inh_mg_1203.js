(function(d){
  var out=[];var A=d.querySelector('article.wgmz');
  var h=A.querySelector('h1.mz-title');
  h.innerHTML='事業会社のマーケターの仕事内容と求められる人物像<span class="mz-h1sub" style="display:block;margin-top:6px;font-size:0.7em;font-weight:700;line-height:1.5;color:#3a4b63"><span style="white-space:nowrap">デジタルだけではない、</span><span style="white-space:nowrap">インハウスマーケターの</span><span style="white-space:nowrap">求人で見る</span></span>';
  h.removeAttribute('data-ph');out.push('h1');
  var s=d.querySelector('#wgmz-ld');var j=JSON.parse(s.textContent);
  (j['@graph']||[j]).forEach(function(g){
    if(g['@type']==='Article'){g.headline='事業会社のマーケターの仕事内容と求められる人物像 デジタルだけではない、インハウスマーケターの求人で見る';g.description='事業会社のマーケター（インハウスマーケター）の求人を集計。デジタル広告だけでなく、ブランドづくり、販促、マス広告まで含めた仕事内容、必須条件、求める人物像、転職で決まった年収をまとめました。';g.dateModified='2026-12-03';}
    if(g['@type']==='BreadcrumbList'){g.itemListElement[g.itemListElement.length-1].name='事業会社のマーケターの仕事内容と求められる人物像';}
  });
  s.textContent=JSON.stringify(j);out.push('ld');
  var bc=d.querySelector('#wg-bc span:last-child');if(bc){bc.textContent='事業会社のマーケターの仕事内容と求められる人物像';out.push('bc');}
  // link to generalist in 内訳 section
  var h2=[].slice.call(A.querySelectorAll('h2')).find(function(x){return x.textContent.indexOf('内訳')>=0});
  if(h2&&!A.querySelector('#mz-mg-link')){
    var n=h2.nextElementSibling;while(n&&n.tagName!=='P')n=n.nextElementSibling;
    var p=d.createElement('p');p.id='mz-mg-link';p.setAttribute('data-wgo','1');
    p.innerHTML='マーケター（全般）の仕事内容、必須条件、年収は、<a href="/magazine/marketer-generalist/">マーケターの仕事内容と求められる人物像</a>で詳しくまとめています。';
    // insert after the section's first figure/table-ish block or paragraph run: put after last P before next H2
    var m=h2.nextElementSibling,last=null;while(m&&m.tagName!=='H2'){if(m.tagName==='P')last=m;m=m.nextElementSibling;}
    (last||n).after(p);out.push('mglink');
  }
  var u=A.querySelector('.mz-upd');if(u){u.textContent=u.textContent.replace(/\d{4}\/\d{2}\/\d{2}/,'2026/12/03');out.push('upd');}
  return out.join(' ');
})
