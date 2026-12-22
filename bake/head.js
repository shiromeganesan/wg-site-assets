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
 W.__wgFunc&&W.__wgFunc();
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
