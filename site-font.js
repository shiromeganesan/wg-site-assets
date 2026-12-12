/* WG site font split (2026-12-13): headings / large / emphasis = Mincho (as-is), reading text = device gothic.
   Source of truth: github.com/shiromeganesan/wg-site-assets/site-font.js. Excluded paths are handled elsewhere or frozen. */
(function(){try{
var P=location.pathname;
var MZ=/^\/magazine(\/|$)/.test(P);if(MZ&&window.__wgSfMz)return;if(MZ)window.__wgSfMz=1;var SCOPE=MZ?'.m_navigation,.p-header,header,.p-footer,.wg-fnav,nav.mzph,#wg-bc':null;
var G='"Hiragino Sans","Hiragino Kaku Gothic ProN","Yu Gothic Medium","Yu Gothic",YuGothic,Meiryo,"Noto Sans CJK JP",sans-serif';
var css='.wg-g{font-family:'+G+'!important}.wg-g4{font-weight:400!important}.wg-gs{letter-spacing:.02em!important}'+(MZ?'':'@media (max-width:600px){html body [class*="card"]>:last-child,html body [class*="-box"]>:last-child{margin-bottom:0!important}html body .wgmk .mk-card{padding:20px!important}html body .wgmk section{padding-top:32px!important;padding-bottom:32px!important}html body .wgmk .mkc-hd br,html body .wgmk .mkc-box dd br{display:none!important}html body .wgmk .mkc-box dl{padding:2px 14px 10px!important}html body .wgmk .mkc-box dt{margin:8px 0 0!important;line-height:1.6!important}html body .wgmk .mkc-box dd{line-height:1.65!important}}html body #wg-mbrel li>span{white-space:nowrap!important}html body .wg-mzlogo img{height:auto!important;aspect-ratio:auto!important;object-fit:contain!important;max-width:100%!important;min-height:0!important}');
function addCss(){if(document.getElementById('wg-sitefont-css'))return;var r=document.head||document.documentElement;if(!r)return;var st=document.createElement('style');st.id='wg-sitefont-css';st.textContent=css;r.appendChild(st)}addCss();
var KEEP=/^(野崎 ?大輔|原口 ?暢之|渡邊 ?裕太朗|爾見 ?一樹|下口 ?直美)/;
var JP=/[぀-ヿ㐀-鿿]/;
var MIN_HEAD=20;function LONG(x){return (x.textContent||'').replace(/\s+/g,'').length>30} // px: this size and up stays Mincho
function BT(e){var b=e;while(b&&b!==document.body&&/^inline/.test(getComputedStyle(b).display))b=b.parentElement;return ((b||e).textContent||'').replace(/[\s\u2060]+/g,'').length}
var UNIT=/^[\u2060\s]*[約件万円億%％／\/\d.,+＋〜~→\-]+[\u2060\s]*$/;
function txt(e){var s='';for(var n=e.firstChild;n;n=n.nextSibling)if(n.nodeType===3)s+=n.data;return s.replace(/\s+/g,'')}
function run(){addCss();var b=document.body;if(!b)return;var all=SCOPE?[].concat.apply([],[].map.call(document.querySelectorAll(SCOPE),function(r){return [r].concat([].slice.call(r.getElementsByTagName('*')))})):b.getElementsByTagName('*'),todo=[],i,e,t,cs,fs;
 for(i=0;i<all.length;i++){e=all[i];if(e.classList.contains('wg-g')||e.classList.contains('wg-gk'))continue;
  var tn=e.tagName;if(tn==='SCRIPT'||tn==='STYLE'||tn==='NOSCRIPT'||tn==='svg')continue;
  t=txt(e);if(!t)continue;cs=getComputedStyle(e);if(!/Mincho/i.test(cs.fontFamily))continue;
  fs=parseFloat(cs.fontSize);
  if(fs>=MIN_HEAD||e.closest('h1,h2,h3,h4')||(KEEP.test(t)&&fs>=16)||(fs>=17&&parseInt(cs.fontWeight,10)>=600&&BT(e)<=40&&!e.closest('a,button,label,[class*="btn"],[class*="button"],nav,header,.m_navigation'))){todo.push([e,0]);continue}
  todo.push([e,1,cs.fontWeight==='500',JP.test(t)&&(parseFloat(cs.letterSpacing)||0)>fs*0.04,t.length<=4&&UNIT.test(t)]);}
 var keep=todo.filter(function(x){return !x[1]}).map(function(x){return x[0]});
 for(i=0;i<todo.length;i++){var y=todo[i];if(!y[1]||!y[4])continue;var pp=y[0].parentElement;for(var q=0;q<keep.length;q++){var kq=keep[q];if(kq===pp||kq.parentElement===pp){y[1]=0;break}}}
 for(i=0;i<todo.length;i++){var x=todo[i],el=x[0];if(!x[1]){el.classList.add('wg-gk');continue}el.classList.add('wg-g');el.style.setProperty('font-family',G,'important');var bk=el;while(bk&&bk!==document.body&&/^inline/.test(getComputedStyle(bk).display))bk=bk.parentElement;if(bk&&bk!==document.body&&!bk.closest('h1,h2,h3,h4')&&LONG(bk)){bk.classList.add('wg-gl');bk.style.setProperty('text-wrap','wrap','important');bk.style.setProperty('word-break','normal','important');if(bk!==el){el.style.setProperty('text-wrap','wrap','important');el.style.setProperty('word-break','normal','important')}}if(x[2]){el.classList.add('wg-g4');el.style.setProperty('font-weight','400','important')}if(x[3]){el.classList.add('wg-gs');el.style.setProperty('letter-spacing','.02em','important')}}}
function flow(){var bs=document.querySelectorAll('.wg-gl'),k,j;for(k=0;k<bs.length;k++){var bl=bs[k];if(bl.closest('h1,h2,h3,h4'))continue;var sp=bl.querySelectorAll('span');for(j=0;j<sp.length;j++){var c=getComputedStyle(sp[j]);if(c.display!=='inline-block')continue;if(c.backgroundColor!=='rgba(0, 0, 0, 0)'||parseFloat(c.paddingLeft)>0||parseFloat(c.borderLeftWidth)>0||sp[j].querySelector('img,svg'))continue;sp[j].style.setProperty('display','inline','important');sp[j].style.setProperty('white-space','normal','important')}}}
function units(){[].forEach.call(document.querySelectorAll('#wg-mbrel li span'),function(x){var nm=x.parentElement.tagName==='LI';x.style.setProperty('display',nm?'inline-block':'inline','important');if(nm||x.closest('li>span'))x.style.setProperty('white-space','nowrap','important')});var es=document.querySelectorAll('.wg-gk:not([data-wgu])'),k;for(k=0;k<es.length;k++){var e=es[k];if(e.childNodes.length!==1||e.firstChild.nodeType!==3)continue;if(parseFloat(getComputedStyle(e).fontSize)<24)continue;var t=e.firstChild.textContent,m=t.match(/^(\s*[+＋]?)(約?)([\d.,]+)(割|万円|億円|円|件|人|名|社|倍|歳|年|か月|ヶ月)?(\s*)$/);if(!m||(!m[2]&&!m[4]))continue;e.setAttribute('data-wgu','1');var S='<span class="wg-gk" style="display:inline!important;font-size:.5em;letter-spacing:0">';e.innerHTML='<span class="wg-gk" style="display:inline!important">'+m[1]+(m[2]?S+m[2]+'</span>':'')+m[3]+(m[4]?S+m[4]+'</span>':'')+m[5]+'</span>'}}
var _run=run;run=function(){_run();flow();units()};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
window.addEventListener('load',run);setTimeout(run,2500);
var _sch=0;function watch(){try{new MutationObserver(function(){if(_sch)return;_sch=1;requestAnimationFrame(function(){_sch=0;run()})}).observe(document.body,{childList:true,subtree:true})}catch(_){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',watch);else watch();
}catch(e){try{console.warn('[wg-sitefont]',e)}catch(_){}}})();
