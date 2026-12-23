/* rail.js 2026-12-04：キャリアの解像度 右カラム「職種図鑑」の箱（マーケティング編・SaaS編）の正本。
   中身は同じリポジトリの rail.html。ページに書かれた箱は予備で、rail.html と違うときだけ差し替える。 */
(function(){
  if(window.__wgRail)return;window.__wgRail=1;
  var KEY='wgRailSync1',SRC='https://shiromeganesan.github.io/wg-site-assets/rail.html';
  function sig(el){
    var hs=[].map.call(el.querySelectorAll('a'),function(a){return a.getAttribute('href')}).join('|');
    return (el.textContent||'').replace(/[\s\u200b\u2060\u00ad]/g,'')+'#'+hs;
  }
  function parse(html){
    var t=document.createElement('div');t.innerHTML=html;
    var m=t.querySelector('.mz-zk:not(.mz-zk-saas)'),s=t.querySelector('.mz-zk-saas');
    if(!m||!s||!m.querySelector('ul a')||!s.querySelector('ul a'))return null;
    return {m:m,s:s};
  }
  function cur(box){
    var p=location.pathname.replace(/\/?$/,'/');
    box.querySelectorAll('ul a').forEach(function(a){
      var h;try{h=new URL(a.getAttribute('href'),location.href).pathname.replace(/\/?$/,'/')}catch(e){return}
      if(h===p)a.classList.add('mz-cur');
    });
  }
  function nb(box){
    var p=box.querySelector('.mz-zk-p');
    if(p&&!p.querySelector('.mz-zk6'))p.innerHTML=p.innerHTML.replace(/主な(\d+)職種/,'<span class="mz-zk6">主な$1職種</span>');
  }
  function css(){
    if(document.getElementById('mz-zk6css'))return;
    var st=document.createElement('style');st.id='mz-zk6css';
    st.textContent='html body .mz-zk .mz-zk-p span.mz-zk6{white-space:nowrap!important;display:inline-block!important}';
    (document.head||document.documentElement).appendChild(st);
  }
  function apply(html){
    var src=parse(html);if(!src)return false;
    var done=false;
    [['.mz-zk:not(.mz-zk-saas)','m'],['.mz-zk-saas','s']].forEach(function(x){
      document.querySelectorAll(x[0]).forEach(function(old){
        var nw=src[x[1]].cloneNode(true);
        if(sig(old)!==sig(nw)){old.replaceWith(nw);old=nw;done=true}
        cur(old);nb(old);
      });
    });
    return done;
  }
  function cached(){try{return localStorage.getItem(KEY)}catch(e){return null}}
  function run(){
    css();
    var c=cached();if(c)apply(c);
    else document.querySelectorAll('.mz-zk').forEach(function(b){cur(b);nb(b)});
    var bucket=Math.floor(Date.now()/600000);
    fetch(SRC+'?v='+bucket,{cache:'no-cache'}).then(function(r){return r.ok?r.text():null}).then(function(t){
      if(!t||!parse(t))return;
      if(t!==c){try{localStorage.setItem(KEY,t)}catch(e){}apply(t)}
    }).catch(function(){});
  }
  /* 2026-12-07 予備：右カラムの箱（aside.mz-rail）がページから消えていたら、正本 rail_aside.html から戻す（GA4に wg_rail_missing を送る） */
  function heal(){
    var art=document.querySelector('article.wgmz.mz-hasrail');
    if(!art||art.querySelector('aside.mz-rail'))return run();
    try{if(window.gtag)gtag('event','wg_rail_missing',{page_path:location.pathname})}catch(e){}
    fetch('https://shiromeganesan.github.io/wg-site-assets/rail_aside.html?v='+Math.floor(Date.now()/600000)).then(function(r){return r.ok?r.text():null}).then(function(t){
      if(t&&!art.querySelector('aside.mz-rail'))art.insertAdjacentHTML('beforeend',t);run();
    }).catch(function(){run()});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',heal);else heal();
})();

/*2026-12-21 色をWGのピンク（ハート#E8467C・件数も#E8467C・灰#5B6675）に統一、大きいカードの件数を1px下げてハートと中心をそろえた／2026-12-11 一覧カードのハートと件数をXと同じ配色に（押す前グレー#5B6675、押した後ピンク#E8467C、ホバーでピンク）*/
(function(){if(document.getElementById('mz-cl-x'))return;var s=document.createElement('style');s.id='mz-cl-x';s.textContent='html body .wgmz .mz-feat .mz-cl .mz-cl-n{top:2px!important}html body .wgmz .mz-cl .mzi .hh{fill:none!important;stroke:#5B6675!important;transition:stroke .2s,fill .2s}html body .wgmz .mz-cl.on .mzi .hh,html body .wgmz .mz-cl .on .mzi .hh{fill:#E8467C!important;stroke:#E8467C!important}html body .wgmz .mz-cl .mz-cl-n{color:#5B6675!important;transition:color .2s}html body .wgmz .mz-cl.on .mz-cl-n{color:#E8467C!important}html body .wgmz .mz-cl .mzi::before{background:rgba(232,70,124,.1)!important}@media (hover:hover){html body .wgmz .mz-cl:hover .mzi .hh{stroke:#E8467C!important}html body .wgmz .mz-cl:hover .mz-cl-n{color:#E8467C!important}}html body .wgmz .mz-cl .mzi .fx i.a{background:#E8467C!important}html body .wgmz .mz-cl .mzi .fx i.b{background:#F7B3CA!important}html body .wgmz .mz-cl.go .mzi .rg,html body .wgmz .mz-cl .go .mzi .rg{animation-name:mzrgx2!important}@keyframes mzrgx2{0%{opacity:1;transform:translate(-50%,-50%) scale(0);border-width:calc(15px*1.05);border-color:#E8467C}60%{opacity:1;border-color:#F7B3CA}100%{opacity:0;transform:translate(-50%,-50%) scale(1);border-width:0;border-color:#F7B3CA}}';(document.head||document.documentElement).appendChild(s)})();

/*2026-12-11 一覧カードのハートと件数をPCだけ小さく（scale 1.7→1.4。数字を「記事を読む」と同じ約13pxに）。スマホは押しやすさ優先で1.7のまま*/
(function(){if(document.getElementById('mz-cl-pc'))return;var s=document.createElement('style');s.id='mz-cl-pc';s.textContent='@media (min-width:768px){html body .wgmz-idx .mz-cards a.mz-card .mz-cl{transform:scale(1.4)!important}}';(document.head||document.documentElement).appendChild(s)})();

/*2026-12-11 PCの一覧カードで、ハートの高さを「記事を読む」の行にそろえる（カードごとに文章量で行の位置が変わるため、位置を測って合わせる）*/
(function(){function al(){var pc=innerWidth>=768;[].forEach.call(document.querySelectorAll('.wgmz-idx .mz-cards a.mz-card'),function(c){var h=c.querySelector('.mz-cl');if(!h)return;h.style.removeProperty('bottom');if(!pc)return;var m=null,all=c.querySelectorAll('*');for(var i=all.length-1;i>=0;i--){if(all[i]!==h&&!h.contains(all[i])&&/記事を読む/.test(all[i].textContent)){m=all[i];break}}if(!m)return;var cr=c.getBoundingClientRect(),hr=h.getBoundingClientRect(),mr=m.getBoundingClientRect();var d=((hr.top+hr.bottom)-(mr.top+mr.bottom))/2;if(Math.abs(d)<1)return;var b=parseFloat(getComputedStyle(h).bottom)||12;h.style.setProperty('bottom',Math.max(4,b+d)+'px','important')});[].forEach.call(document.querySelectorAll('.wgmz-idx .mz-cards a.mz-card .mz-cl'),function(h){h.setAttribute('data-al','1')})}var t;function q(){clearTimeout(t);t=setTimeout(al,120)}/*heart no-jump 1214*/try{var st=document.createElement('style');st.textContent='@media(min-width:768px){html body .wgmz-idx .mz-cards a.mz-card .mz-cl:not([data-al]){opacity:0!important}html body .wgmz-idx .mz-cards a.mz-card .mz-cl[data-al]{transition:opacity .2s}}';(document.head||document.documentElement).appendChild(st)}catch(e){}function now(){try{al()}catch(e){}}window.__wgAl=now;/*一覧の保存方式が、画面に出す直前に呼ぶ*/if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',now);else now();try{document.fonts&&document.fonts.ready.then(now)}catch(e){}try{new MutationObserver(function(ms){for(var i=0;i<ms.length;i++){var e=ms[i].target;if(e.closest&&e.closest('.wgmz-idx .mz-card')){now();return}}}).observe(document.documentElement,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-label']})}catch(e){}setTimeout(function(){[].forEach.call(document.querySelectorAll('.mz-cl'),function(h){h.setAttribute('data-al','1')})},3000);if(document.readyState==='complete')q();else addEventListener('load',q);addEventListener('resize',q);setTimeout(q,1500);setTimeout(q,4000)})();
