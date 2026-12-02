(function(d){var o=[];var h=d.querySelector('h1.mz-title .mz-h1sub');if(h){h.textContent='求人で見る、領域を絞らないマーケター（全般）';o.push('h1');}
var s=d.querySelector('#wgmz-ld');if(s){s.textContent=s.textContent.split('求人で見る、領域を絞らない「マーケター（全般）」').join('求人で見る、領域を絞らないマーケター（全般）');JSON.parse(s.textContent);o.push('ld');}
var b=d.querySelector('#wg-bc span:last-child');if(b){b.textContent=b.textContent.replace('求人で見る、領域を絞らない「マーケター（全般）」','求人で見る、領域を絞らないマーケター（全般）');o.push('bc');}
return o.join(' ');})
