(function(doc){
var a=doc.querySelector('article.wgmz');if(!a)return 'noart';
if(a.getAttribute('data-r1202'))return 'already';
var NEW='マーケター（全般）',log=[];
function R(s,f,t){var re=new RegExp(f.split('').map(function(c){return c.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}).join('[\\u2060\\u200b]*'),'g');return s.replace(re,t);}

var IH='https://whiteglasses.co.jp/magazine/inhouse-marketer/';
function textNodes(root){var w=doc.createTreeWalker(root,NodeFilter.SHOW_TEXT),o=[];while(w.nextNode())o.push(w.currentNode);return o;}
var grw=a.querySelector('.mz-grw'),def=a.querySelector('#mz-def-marketer');
function skip(t){return (grw&&grw.contains(t))||(def&&def.contains(t));}
// 1) text replacements + renumber
var map={'①':'②','②':'③','③':'④','④':'①'},n=0;
textNodes(a).forEach(function(t){if(skip(t))return;var s=t.nodeValue,o=s;
 s=s.replace(/[①②③④]/g,function(c){return map[c]});
 s=R(s,'マーケター・デジタルマーケター',NEW);
 s=s.replace(/SEO・コンテンツ(?!マーケ)/g,'SEO・コンテンツマーケティング');
 s=R(s,'データ分析・リサーチ','データアナリスト・リサーチ');
 if(s!==o){t.nodeValue=s;n++;}});
log.push('text:'+n);
// 2) reorder rows so ① comes before ②
var flow=a.querySelector('h2#mz2').parentElement;
function firstNum(el){var m=(el.textContent||'').match(/[①-⑪]/);return m?m[0]:null;}
var mv=0;
textNodes(a).forEach(function(t){
 if(!/^\s*①/.test(t.nodeValue)||skip(t))return;
 if(t.parentElement.closest('script,style'))return;
 var el=t.parentElement;
 while(el&&el!==a){var p=el.parentElement;if(!p||p===flow||el.tagName==='H3'&&p===flow)break;
  if(firstNum(el)==='①'){var sib=null;for(var i=0;i<p.children.length;i++){var c=p.children[i];if(c!==el&&firstNum(c)==='②'){sib=c;break;}}
   if(sib){if(sib.compareDocumentPosition(el)&Node.DOCUMENT_POSITION_FOLLOWING){p.insertBefore(el,sib);mv++;}break;}}
  el=p;}
});
log.push('moved:'+mv);
// 3) new section for ① before 支援会社 h2
var h3=[].slice.call(flow.querySelectorAll(':scope > h3')).find(function(h){return /^\s*①/.test(h.textContent)});
var h2s=flow.querySelector('h2#mz3');
if(h3&&h2s){
 var blk=[h3],x=h3.nextElementSibling;while(x&&!/^H[23]$/.test(x.tagName)){blk.push(x);x=x.nextElementSibling;}
 var nh=doc.createElement('h2');nh.id='mz3a';nh.setAttribute('data-wgo','1');nh.innerHTML='<span class="mz-hb">領域を絞らないマーケター（全般）</span>';
 var np=doc.createElement('p');np.setAttribute('data-wgo','1');np.textContent='職種名が「マーケター」「デジタルマーケター」「マーケティング担当」などで、担当する手段や領域を絞らずに募集している求人を、この記事では「マーケター（全般）」と表記しています。事業会社の募集が中心です。';
 flow.insertBefore(nh,h2s);flow.insertBefore(np,h2s);blk.forEach(function(e){flow.insertBefore(e,h2s);});
 // link sentence in moved block
 blk.forEach(function(e){textNodes(e).forEach(function(t){
  if(t.nodeValue.indexOf('デジタル以外の手段も含めた仕事内容は、')>=0)t.nodeValue=t.nodeValue.replace('デジタル以外の手段も含めた仕事内容は、','マーケター（全般）と、ブランドマネージャーや販促、CRMなどの専門職をまとめた事業会社のマーケティング職の全体像は、');
  if(/^で紹介しています。/.test(t.nodeValue))t.nodeValue=t.nodeValue.replace(/^で紹介しています。/,'でまとめています。');});});
 log.push('sec:'+blk.length);
}
// 4) headings for 支援会社/事業会社
[['mz3','支援会社で多い職種','支援会社で多い専門職種'],['mz4','事業会社で多い職種','事業会社で多い専門職種']].forEach(function(r){var h=a.querySelector('h2#'+r[0]);if(h){var s=h.querySelector('.mz-hb')||h;s.textContent=s.textContent.replace(r[1],r[2]);}});
var h4=a.querySelector('h2#mz4'),p4=h4&&h4.nextElementSibling;
if(p4&&p4.tagName==='P'){p4.insertAdjacentHTML('beforeend','全般を担う①マーケター（全般）のほかに、ブランドや販促、CRMなどを専門に担うポジションがあります。事業会社のマーケティング職をまとめて見るなら、<a href="'+IH+'">事業会社のマーケティング職の仕事内容と求められる人物像</a>へ。');}
// 5) TOC
var toc=a.querySelector('nav.mz-toc ol');
if(toc){[].slice.call(toc.querySelectorAll('a')).forEach(function(l){var h=l.getAttribute('href');
 if(h==='#mz1')l.textContent=l.textContent.replace('「マーケター」','「マーケター（全般）」');
 if(h==='#mz3')l.textContent='支援会社で多い専門職種';
 if(h==='#mz4')l.textContent='事業会社で多い専門職種';});
 var l3=toc.querySelector('a[href="#mz3"]');if(l3){var li=doc.createElement('li');li.innerHTML='<a href="#mz3a">領域を絞らないマーケター（全般）</a>';l3.parentElement.parentElement.insertBefore(li,l3.parentElement);}}
// 6) conclusion h2, kpi, paragraph
var h1x=a.querySelector('h2#mz1 .mz-hb');if(h1x)textNodes(h1x).forEach(function(t){t.nodeValue=t.nodeValue.replace('「マーケター」','「マーケター（全般）」')});
var kl=a.querySelector('.mz-kpic.k1 .mz-kpil');if(kl)kl.textContent='マーケター（全般）の募集（「マーケター」「マーケティング担当」など）';
textNodes(a).forEach(function(t){var s=t.nodeValue,o=s;
 s=s.replace('「マーケティング担当」の募集で41.9%でした','「マーケティング担当」の募集（この記事では「マーケター（全般）」と表記します）で41.9%でした');
 s=s.replace('続く3つの見出しで紹介します','続く4つの見出しで紹介します');
 s=s.replace('続く3つの見出しと対応しています。','続く4つの見出しと対応しています。①マーケター（全般）は事業会社の募集が中心です。');
 if(s!==o)t.nodeValue=s;});
var dn=a.querySelector('#mz-def-note');if(dn)dn.textContent='①マーケター（全般）は、担当する手段や領域を絞らずに募集している求人です。広告運用やCRMなどの専門職種を含めた「マーケターの仕事全体」の割合ではありません。';
// 7) definition box + group box
if(def){def.innerHTML='<p class="mz-boxt">この記事での職種の分け方</p><p>この記事で扱う11の職種は、どれもマーケティングの仕事です。そのうえで、求人の職種名で2つに分けています。職種名に手段や領域が入っていない「マーケター」「デジタルマーケター」「マーケティング担当」などの募集は①「マーケター（全般）」、手段や領域が決まっている募集（広告運用、CRM・MA、SEO・コンテンツマーケティングなど）は②〜⑪の専門職種です。事業会社のマーケティング職には、マーケター（全般）と、ブランドマネージャーや販促などの専門職種の両方が含まれます。</p>';}
if(grw){var cs=grw.querySelectorAll('.mz-grc');
 if(cs[0])cs[0].innerHTML='<p class="mz-grh">ゼネラリスト（全般）</p><p class="mz-gri"><b>①</b>マーケター（全般）<br>職種名が「マーケター」「マーケティング担当」など。事業会社が中心</p>';
 if(cs[1])cs[1].innerHTML='<p class="mz-grh">スペシャリスト（専門）</p><p class="mz-gri"><b>②〜④</b>支援会社で多い：アカウントプランナー・広告営業、広告運用、マーケティングコンサルタント</p><p class="mz-gri"><b>⑤〜⑧</b>事業会社で多い：CRM・MA、グロース・プロダクトマーケティング、ブランドマネージャー、販促・プロモーション・宣伝</p><p class="mz-gri"><b>⑨〜⑪</b>どちらにもある：SEO・コンテンツマーケティング、SNSマーケティング、データアナリスト・リサーチ</p>';}
// 8) date
var up=a.querySelector('.mz-upd');if(up)up.textContent='更新：2026/12/02';
[].slice.call(doc.querySelectorAll('script[type="application/ld+json"]')).forEach(function(s){if(a.contains(s)||true){var o=s.textContent,v=o.replace(/"dateModified":"[^"]*"/,'"dateModified":"2026-12-02"');if(v!==o)s.textContent=v;}});
a.setAttribute('data-r1202','1');
return log.join(' ');
})
