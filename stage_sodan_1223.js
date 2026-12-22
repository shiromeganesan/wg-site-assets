/* 12/23 一覧の段階の入口・5記事の相談Q&A を編集画面の本文に入れる（二重に入らない）。保存は別に行う */
(async function(){
var id=(location.pathname.match(/edit\/(\d+)/)||[])[1],D=(await (await fetch('https://raw.githubusercontent.com/shiromeganesan/wg-site-assets/main/stage_sodan_1223.json?'+Date.now())).json())[id];
if(!D)return 'no data '+id;
var doc=[].map.call(document.querySelectorAll('iframe'),function(f){try{return f.contentDocument}catch(e){}}).filter(function(d){return d&&d.querySelector('.wgmz')})[0]||document;
var r=doc.querySelector('.wgmz');if(!r)return 'no wgmz';
if(D.stage){if(doc.querySelector('.mz-stage'))return 'already';var t=doc.querySelector('.wgmz .mz-topics');if(!t)return 'no topics';t.insertAdjacentHTML('afterend',D.stage);return 'stage '+doc.querySelectorAll('.mz-stage').length+' links '+doc.querySelectorAll('.mz-stage a').length+' inputs '+doc.querySelectorAll('.mz-stage input').length}
if(doc.querySelector('.mz-sodan'))return 'already';
var hs=[].filter.call(doc.querySelectorAll('.wgmz h2,.wgmz h3'),function(h){return h.textContent.replace(/\u2060/g,'').indexOf(D.at)>=0});if(hs.length!==1)return 'h2 '+hs.length;
hs[0].insertAdjacentHTML('beforebegin',D.html);
var m=doc.querySelector('.wgmz .mz-meta'),dn=0,ld=0;if(m){var w=doc.createTreeWalker(m,4),n;while(n=w.nextNode())if(/更新：\d{4}\/\d\d\/\d\d/.test(n.data)){n.data=n.data.replace(/更新：\d{4}\/\d\d\/\d\d/,'更新：2026/12/23');dn++}}
doc.querySelectorAll('script[type*=ld]').forEach(function(x){var t=x.textContent;if(/"dateModified"/.test(t)){t=t.replace(/"dateModified"(\s*:\s*)"\d{4}-\d\d-\d\d/,'"dateModified"$1"2026-12-23');JSON.parse(t);x.textContent=t;ld++}});return D.slug+' date'+dn+' ld'+ld+' '+doc.querySelectorAll('.mz-sodan').length+' prev:'+(hs[0].previousElementSibling.previousElementSibling||{}).className;
})()
