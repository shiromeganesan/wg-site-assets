/*lite*/(function(){var W=window,D=document,H=D.documentElement;
var BASE='__BASE__',LIST=__LIST__;
var m=location.pathname.match(/^\/magazine\/([a-z0-9-]+)\/?$/),slug=m&&m[1],V=null,iw=W.innerWidth;
var ap=W.CSS&&CSS.supports&&CSS.supports('word-break','auto-phrase');
var wk=!ap&&/AppleWebKit/.test(navigator.userAgent)&&!/Chrom(e|ium)\//.test(navigator.userAgent);
if(slug&&LIST[slug]&&(ap||wk))V=(ap?'c':'w')+(iw<600?'-sp':iw>=1100?'-pc':'');
if(V&&!/-/.test(V))V=null;
function legacy(){D.write('<script src="'+BASE+'mz.js"><\/script>')}
if(!V){legacy();return}
var st=D.createElement('style');st.id='wg-lh';st.textContent='html[data-wglh] body{opacity:0!important}';D.head.appendChild(st);H.setAttribute('data-wglh','');
W.__wgLite=1;
H.lang='ja';/* 日本語のページだと示す（script#wg-lang を止めているので、ここで付ける） */
/* 旧来の整形スクリプトを、実行される前に止める */
var OFF=/^(wg-fmz|wg-h1|wg-lang|wg-h3|wg-slash|wg-jbr|wg-railjs)$/;
var mo=new MutationObserver(function(r){for(var i=0;i<r.length;i++)for(var a=r[i].addedNodes,j=0;j<a.length;j++)if(a[j].nodeName==='SCRIPT'&&OFF.test(a[j].id))a[j].type='x-off'});mo.observe(H,{childList:true,subtree:true});
var F='"Shippori Mincho B1"',v=LIST[slug],ff=D.createElement('style');ff.id='wg-lf';
ff.textContent=[500,700].map(function(w){return '@font-face{font-family:'+F+';font-weight:'+w+';font-display:block;src:url('+BASE+'b/'+slug+'-'+w+'.woff2?'+v+') format("woff2")}'}).join('');D.head.appendChild(ff);
var fp=Promise.all([500,700].map(function(w){return D.fonts.load(w+' 20px '+F,'\u3042')}));
D.write('<script src="'+BASE+'b/'+slug+'-'+V+'.js?'+v+'"><\/script>');
(new Image()).src='https://cdn.peraichi.com/__LOGO__';
var shown=0;function show(){if(shown)return;shown=1;requestAnimationFrame(function(){requestAnimationFrame(function(){H.removeAttribute('data-wglh')})})}
D.addEventListener('DOMContentLoaded',function(){
 mo.disconnect();var B=W.__wgBake,s8=D.getElementById('section-8');
 function hash(){var h=5381,w=document.createTreeWalker(s8,4),n,l=0,i,s;function A(s){for(i=0;i<s.length;i++){h=(h*33^s.charCodeAt(i))>>>0;l++}}while(n=w.nextNode()){if(/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName))continue;A(n.data.replace(/[\s\u200b\u2060\u00ad]/g,''))}[].forEach.call(s8.querySelectorAll('a[href]'),function(a){A(a.getAttribute('href').split('?')[0])});return h+'-'+l}
 if(!B||!s8||hash()!==B.h){/* 記事が保存後に直されている：今までの方式で表示 */
  W.__wgLite=0;ff.remove();[].forEach.call(D.querySelectorAll('script[type="x-off"]'),function(x){var y=D.createElement('script');y.id=x.id;if(x.src)y.src=x.src;y.textContent=x.textContent;x.replaceWith(y)});
  var y=D.createElement('script');y.src=BASE+'mz.js';y.onload=y.onerror=function(){H.removeAttribute('data-wglh')};D.head.appendChild(y);return}
 var c=D.createElement('style');c.id='wg-lc';c.textContent=B.css+'html body article.wgmz .mz-mid a.mz-midb{border-radius:0!important}';D.head.appendChild(c);
 B.hc.forEach(function(x){H.classList.add(x)});
 function at(e,a){a.forEach(function(x){if(e.getAttribute(x[0])!==x[1])e.setAttribute(x[0],x[1])})}
 at(D.body,B.body);for(var k in B.secs){var e=D.getElementById(k);if(e){at(e,B.secs[k].a);e.innerHTML=B.secs[k].h}}
 /* 記事内のセルフチェック（.mz-tool）：保存した見た目にはボタンの動きが付いていないので、組み立て直して動きを付け、改行などの見た目は保存したものを写す（2026-12-24） */
 var TL=[].map.call(D.querySelectorAll('.mz-tool[data-ready]'),function(t){var o=t.cloneNode(true);[].slice.call(t.children).forEach(function(x){if(/(^| )mzt-(hint|q|out)( |$)/.test(x.className))x.remove()});t.removeAttribute('data-ready');return[t,o]});
 W.__wgFunc&&W.__wgFunc();
 TL.forEach(function(p){['hint','q','ql','opts','opt','inrow','in','unit','out'].forEach(function(k){var n=p[0].querySelectorAll('.mzt-'+k),o=p[1].querySelectorAll('.mzt-'+k);if(n.length!==o.length)return;[].forEach.call(o,function(x,i){[].forEach.call(x.attributes,function(a){n[i].setAttribute(a.name,a.value)});if(/^(hint|ql|opt|unit|out)$/.test(k))n[i].innerHTML=x.innerHTML})})});
 /* スマホのメニュー：「＋」で開閉（script#wg-jbr にある処理と同じもの。wg-jbr を止めているのでここで動かす。2026-12-24） */
 (function(){var lt=0,sx=0,sy=0,tg=function(e){var t=e.target,l=t&&t.closest&&t.closest(".m_navigationMenu li.wgdd");if(!l)return false;if(t.closest(".wgsub")){e.stopPropagation();return false}if(innerWidth>768)return false;e.preventDefault();e.stopPropagation();l.classList.toggle("wg-open");return true};window.addEventListener("touchstart",function(e){var t=e.touches[0];sx=t.clientX;sy=t.clientY},{capture:true,passive:true});window.addEventListener("touchend",function(e){var t=e.changedTouches[0];if(Math.abs(t.clientX-sx)>10||Math.abs(t.clientY-sy)>10)return;if(tg(e))lt=Date.now()},{capture:true,passive:false});window.addEventListener("click",function(e){if(Date.now()-lt<800){var t=e.target;if(t.closest&&t.closest(".m_navigationMenu li.wgdd")&&!t.closest(".wgsub")){e.preventDefault();e.stopPropagation()}return}tg(e)},true)})();
 /* 画面下の固定ボタン：フッターが見えている間は隠す（script#wg-jbr にある処理と同じもの。抜けていて、フッターに重なったままになっていた。2026-12-25） */
 if(W.IntersectionObserver){var ftv=D.querySelector('.s_footer-peraichi');if(ftv)new IntersectionObserver(function(en){D.documentElement.classList.toggle('wg-ftv',en[en.length-1].isIntersecting)}).observe(ftv)}
 /* ヘッダー：PCはスクロールで1段に縮める・幅が狭いときは三本線（記事本文の script#wg-jbr にある処理と同じもの。wg-jbr を止めているのでここで動かす。2026-12-23） */
 (function(){var H=document.documentElement,B=1180,mode='',panel,btn;function q(s){return document.querySelector(s)}function nav(){return q('.p-header-nav-floating-btn__bottom .p-m_navigationMenu')}function build(){if(btn)return;var row=q('.p-header-nav-floating-btn__top-btns-row'),u=nav();if(!row||!u)return;btn=document.createElement('button');btn.type='button';btn.className='wg-hb';btn.setAttribute('aria-label','メニュー');btn.setAttribute('aria-expanded','false');btn.innerHTML='<span></span><span></span><span></span>';row.appendChild(btn);panel=document.createElement('nav');panel.className='wg-hp';panel.setAttribute('aria-label','メニュー');var h='';[].slice.call(u.children).forEach(function(li){var a=li.querySelector(':scope>a'),sub=li.querySelector(':scope>ul');if(!a)return;var t=a.textContent.trim();if(sub){h+='<p class="wg-hl">'+t+'</p><ul>'+[].slice.call(sub.querySelectorAll('a')).map(function(x){return '<li><a href="'+x.getAttribute('href')+'">'+x.textContent.trim()+'</a></li>'}).join('')+'</ul>'}else h+='<ul><li><a href="'+a.getAttribute('href')+'">'+t+'</a></li></ul>'});var bz=q('[data-wgbizbtn] a');if(bz)h+='<a class="wg-hbz" href="'+bz.getAttribute('href')+'">'+bz.textContent.trim()+'</a>';panel.innerHTML=h;document.body.appendChild(panel);btn.addEventListener('click',function(e){e.stopPropagation();tog(!H.classList.contains('wghp-open'))});document.addEventListener('click',function(e){if(H.classList.contains('wghp-open')&&!panel.contains(e.target))tog(false)});document.addEventListener('keydown',function(e){if(e.key==='Escape')tog(false)})}function tog(o){H.classList.toggle('wghp-open',o);btn&&btn.setAttribute('aria-expanded',o?'true':'false')}function R(e){return e.getBoundingClientRect()}function vis(){return [].slice.call(document.querySelectorAll('.p-header-nav-floating-btn__top .p-header-nav-floating-btn__editable-btn')).filter(function(b){return b.offsetWidth>0})}function left(){var v=vis();return v.length?Math.min.apply(null,v.map(function(b){return R(b).left})):innerWidth}function clear(){H.classList.remove('wgham','wgham-nb','wgcmp','wgcmp-nb');var u=nav();u&&u.style.removeProperty('left');tog(false)}function ham(){H.classList.remove('wgcmp','wgcmp-nb');var u=nav();u&&u.style.removeProperty('left');H.classList.add('wgham');build();H.classList.remove('wgham-nb');var l=q('.p-header__logo img');if(l&&left()<R(l).right+28)H.classList.add('wgham-nb');mode='ham'}function cmp(){var u=nav(),l=q('.p-header__logo img');if(!u||!l)return ham();H.classList.remove('wgham','wgham-nb');tog(false);H.classList.add('wgcmp');H.classList.remove('wgcmp-nb');var lr=R(l).right,w=R(u).width,bl=left();if(w>bl-lr-48){H.classList.add('wgcmp-nb');bl=left()}if(w>bl-lr-32)return ham();u.style.setProperty('left',Math.round((lr+bl)/2-w/2)+'px','important');mode='cmp'}function L(){var w=innerWidth;if(w<769){if(mode){clear();mode=''}return}if(w<B)return ham();if(scrollY>160){if(mode!=='cmp')cmp()}else if(mode!=='top'){clear();mode='top'}}addEventListener('scroll',L,{passive:true});addEventListener('resize',function(){mode='';L()});addEventListener('load',function(){mode='';L()});L()})();
 /* 最初の画面に入る画像がそろってから出す（あとから現れるのを防ぐ） */
 var im=[].filter.call(D.images,function(i){if(i.closest('#mz-bar'))return false;var r=i.getBoundingClientRect();return i.src&&r.width>0&&r.top<innerHeight&&r.bottom>=0&&getComputedStyle(i).display!=='none'}).map(function(i){return i.complete?0:new Promise(function(r){i.addEventListener('load',r);i.addEventListener('error',r)})});
 var ip=Promise.race([Promise.all(im),new Promise(function(r){setTimeout(r,1200)})]);
 Promise.all([fp,ip]).then(show,function(){ff.remove();show()});
 /* 書体が間に合わないときは、あとから差し替わらないよう書体ごと外して出す（ちらつき防止） */
 setTimeout(function(){if(!shown){ff.remove();show()}},2500);
});
W.__wgFunc=function(){__FUNC__
};
})();
