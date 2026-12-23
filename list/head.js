/*lite list*/(function(){var W=window,D=document,H=D.documentElement,BASE='__BASE__',v='__VER__';
if(!v||location.pathname.replace(/\/$/,'')!=='/magazine')return;
var iw=W.innerWidth,ap=W.CSS&&CSS.supports&&CSS.supports('word-break','auto-phrase'),wk=!ap&&/AppleWebKit/.test(navigator.userAgent)&&!/Chrom(e|ium)\//.test(navigator.userAgent);
var V=iw<600?'-sp':iw>=1180?'-pc':'';if(!V||!(ap||wk))return;V=(ap?'c':'w')+V;
W.__wgLiteList=1;
/* 整形スクリプトを、実行される前に止める（保存済みの結果を使うため） */
var OFF=/^(wg-kin|wg-brk|wg-phr2|wg-fmz|wg-h1|wg-lang|wg-h3|wg-slash|wg-jbr)$/,FN=/^(wg-ep-hash|wg-tagf|wg-featjs|wg-prclick|wg-allview|wg-rankjs|wg-railjs|wg-sitefont|wg-cv|wg-cardlike)$/;/* FN＝機能。本文を差し替えたあとに、元の順番で動かす */
var hs=D.createElement('style');hs.id='wg-lh';hs.textContent='html[data-wglh] body{opacity:0!important}html[data-wgls] [id^="section-"]{display:none!important}'/* 差し替える前の本文は配置計算をしない（捨てる分の計算を省く） */;D.head.appendChild(hs);H.setAttribute('data-wglh','');H.setAttribute('data-wgls','');
var pl=D.createElement('link');pl.rel='preload';pl.as='script';
var mo=new MutationObserver(function(r){for(var i=0;i<r.length;i++)for(var a=r[i].addedNodes,j=0;j<a.length;j++)if(a[j].nodeName==='SCRIPT'&&(OFF.test(a[j].id)||FN.test(a[j].id))){a[j].type='x-off';if(a[j].id==='wg-sitefont'){pl.href=a[j].src;D.head.appendChild(pl)}}});mo.observe(H,{childList:true,subtree:true});
/* テーマCSS（7.3MB）を、一覧で使う指定だけの版に */
var l=D.querySelector('link[rel="stylesheet"][href*="template_files/css/style.css"]'),s=null;
if(l){s=D.createElement('style');s.id='wg-themelite';s.textContent=__CSS__;l.parentNode.insertBefore(s,l.nextSibling);l.disabled=true}
/* 明朝は、一覧で使う字だけの書体を先に読む */
var F='"Shippori Mincho B1"',ff=D.createElement('style');ff.id='wg-lf';ff.textContent=[500,700].map(function(w){var u=BASE+'b/list-'+w+'.woff2?'+v,q=D.createElement('link');q.rel='preload';q.as='font';q.type='font/woff2';q.crossOrigin='';q.href=u;D.head.appendChild(q);return '@font-face{font-family:'+F+';font-weight:'+w+';font-display:block;src:url('+u+') format("woff2")}'}).join('');D.head.appendChild(ff);
(new Image()).src='https://cdn.peraichi.com/__LOGO__';
D.write('<script src="'+BASE+'b/list-'+V+'.js?'+v+'"><\/script>');
D.addEventListener('DOMContentLoaded',function(){
 mo.disconnect();var B=W.__wgBake,s8=D.getElementById('section-8');
 W.__h=function(){__HASH__};
 function run(re){var a=[].filter.call(D.querySelectorAll('script[type="x-off"]'),function(x){return re.test(x.id)}),i=0;(function nx(){for(;i<a.length;){var x=a[i++],y=D.createElement('script');y.id=x.id;if(x.src){y.async=false;y.src=x.src;if(x.id==='wg-sitefont'||x.id==='wg-jbr'){y.onload=y.onerror=nx;x.replaceWith(y);return}}else y.textContent=x.textContent;x.replaceWith(y)}fin()})()}
 function fin(){var ok=0;function show(){if(ok)return;ok=1;/* カードの日付の大きさをそろえる（先頭の大きいカード12px、ほかは13px＝公開中の表示と同じ） */[].forEach.call(D.querySelectorAll('.wgmz p.mz-cd'),function(p){var l=p.querySelector('.mz-cd-l');if(!l)return;var s=p.querySelector('.mz-cd-s');p.setAttribute('data-wgfs','1');p.setAttribute('data-wgfsg','');var ft=p.closest('.mz-feat');if(ap||ft)p.style.setProperty('font-size','12px');else p.style.setProperty('font-size','13px','important');if(s)s.style.removeProperty('font-size');if(ft)l.style.removeProperty('font-size');else l.style.setProperty('font-size','13px','important')});requestAnimationFrame(function(){requestAnimationFrame(function(){if(W.__wgAl)W.__wgAl();/* 書体が反映された状態でハートの高さを合わせてから出す */H.removeAttribute('data-wglh')})})}
  /* 書体が間に合わないときは、あとから差し替わらないよう書体ごと外して出す（ちらつき防止） */
  if(!B||!W.__wgLiteList){if(D.fonts&&D.fonts.ready)D.fonts.ready.then(show);else show();setTimeout(show,2500);return}
  /* 最初の画面に入る画像がそろってから出す（あとから現れるのを防ぐ） */
  var im=[].filter.call(D.images,function(i){if(i.closest('#mz-bar'))return false;var r=i.getBoundingClientRect();return i.src&&r.width>0&&r.top<innerHeight&&r.bottom>=0&&getComputedStyle(i).display!=='none'}).map(function(i){return i.complete?0:new Promise(function(r){i.addEventListener('load',r);i.addEventListener('error',r)})});
  var ip=Promise.race([Promise.all(im),new Promise(function(r){setTimeout(r,1200)})]);
  Promise.all([500,700].map(function(w){return D.fonts.load(w+' 20px '+F,'\u3042')}).concat(ip)).then(show,function(){ff.remove();show()});setTimeout(function(){if(!ok){ff.remove();show()}},2500)}
 if(!B||!s8||W.__h()!==B.h){/* 一覧が保存後に直されている：今までの方式で表示 */
  W.__wgLiteList=0;H.removeAttribute('data-wgls');if(l){l.disabled=false;s.remove()}run(/./);return}
 var c=D.createElement('style');c.id='wg-lc';c.textContent=B.css+'html body .wgmz-idx p.mz-pknote{line-height:'+(iw<600?1.75:1.8)+'!important}';D.head.appendChild(c);B.hc.forEach(function(x){H.classList.add(x)});
 function at(e,a){a.forEach(function(x){if(e.getAttribute(x[0])!==x[1])e.setAttribute(x[0],x[1])})}
 at(D.body,B.body);for(var k in B.secs){var e=D.getElementById(k);if(e){at(e,B.secs[k].a);e.innerHTML=B.secs[k].h}}
 H.removeAttribute('data-wgls');
 /* 順位といいね件数は、控えがない人には保存時の値を先に出す（あとから並びや数字が現れて動くのを防ぐ。最新の値は各機能が取りに行く） */
 try{var N=Date.now(),L=localStorage,q=JSON.parse(L.getItem('wgRank2')||'null');if(B.rk&&!(q&&q.r&&N-q.t<21600000))L.setItem('wgRank2',JSON.stringify({r:B.rk.r,m:B.rk.m,t:N}));q=JSON.parse(L.getItem('wgCardLike2')||'null');if(B.lk&&!(q&&q.d))L.setItem('wgCardLike2',JSON.stringify({t:N-120000,d:B.lk}))}catch(e){}
 run(FN);
});
})();
