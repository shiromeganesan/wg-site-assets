/* 12/23 一覧の段階の入口・5記事の相談Q&A を編集画面の本文に入れる（二重に入らない）。保存は別に行う */
(async function(){
var id=(location.pathname.match(/edit\/(\d+)/)||[])[1],D=(await (await fetch('https://raw.githubusercontent.com/shiromeganesan/wg-site-assets/main/stage_sodan_1223.json?'+Date.now())).json())[id];
if(!D)return 'no data '+id;
var doc=[].map.call(document.querySelectorAll('iframe'),function(f){try{return f.contentDocument}catch(e){}}).filter(function(d){return d&&d.querySelector('.wgmz')})[0]||document;
var r=doc.querySelector('.wgmz');if(!r)return 'no wgmz';
if(D.stage){if(doc.querySelector('.mz-stage'))return 'already';var t=doc.querySelector('.wgmz .mz-topics');if(!t)return 'no topics';t.insertAdjacentHTML('afterend',D.stage);return 'stage '+doc.querySelectorAll('.mz-stage').length+' links '+doc.querySelectorAll('.mz-stage a').length+' inputs '+doc.querySelectorAll('.mz-stage input').length}
if(doc.querySelector('.mz-sodan'))return 'already';
var hs=[].filter.call(doc.querySelectorAll('.wgmz h2'),function(h){return h.textContent.replace(/\u2060/g,'').indexOf(D.at)>=0});if(hs.length!==1)return 'h2 '+hs.length;
hs[0].insertAdjacentHTML('beforebegin',D.html);return D.slug+' '+doc.querySelectorAll('.mz-sodan').length+' prev:'+(hs[0].previousElementSibling.previousElementSibling||{}).className;
})()
