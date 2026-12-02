(function(doc){
var a=doc.querySelector('article.wgmz');if(!a)return'noart';if(a.getAttribute('data-f1203'))return'already';
var log=[];
function esc(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');}
function rx(f){return new RegExp(f.split('').map(esc).join('(?:<wbr>|[\\u2060\\u200b])*'),'g');}
function R(el,f,t){var h=el.innerHTML,n=h.replace(rx(f),t);if(n!==h){el.innerHTML=n;return 1}return 0}
[].slice.call(a.querySelectorAll('p')).forEach(function(p){
 if(R(p,'職種名でいちばん多いのは、責任者・マネージャー・リーダー候補の募集（32.2%）です。','職種名に含まれる言葉では、「責任者」「マネージャー」「リーダー」が32.2%と最も多く、管理職候補の募集が目立ちます。'))log.push('k1');
 if(R(p,'職種名で分けると、次のような呼び方が並びます。','職種名に出てくる言葉を数えると、次のとおりです（1つの求人に複数の言葉が入ることがあります）。'))log.push('k2');
 if(R(p,'の「マーケター」とは、母数も割合も異なります。','の「マーケター（全般）」とは、母数も割合も異なります。「事業会社のマーケティング職の内訳」の図だけは、職種一覧と同じ集計を使っています。'))log.push('k3');
});
a.setAttribute('data-f1203','1');return log.join(',');
})
