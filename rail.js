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
