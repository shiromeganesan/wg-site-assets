/* mzfix1202: rough ratios -> exact decimals (text, FAQ JSON-LD), update date. Run in Peraichi editor: await wgFix1202(slug) */
window.wgFix1202=function(slug){
var d=window.__mzdoc||[...document.querySelectorAll('iframe')].map(function(f){try{return f.contentDocument}catch(e){return null}}).find(function(x){return x&&x.querySelector('article.wgmz')});
var art=d.querySelector('article.wgmz');
var C={
'interview-rejection-reasons':[
 ['コメントの約2割には','コメントの53.3%には'],
 ['コメントでは、約2割に、','コメントでは、53.3%に、'],
 ['「志望動機・キャリアの軸」「受け答え・伝え方」「カルチャー」が約1割ずつ続きます','「志望動機・キャリアの軸」（13.1%）、「受け答え・伝え方」（9.9%）、「カルチャー」（9.5%）が続きます'],
 ['全体の約3割でした','全体の33.4%でした'],
 ['全体の約3割を占めました','全体の33.4%を占めました'],
 ['経験不足の比率は約2割まで下がり','経験不足の比率は20.9%まで下がり'],
 ['一次では経験不足が4割近くですが、最終では約2割です','一次では経験不足が35.9%ですが、最終では20.9%です'],
 ['経験・スキル不足が約3割で最多です','経験・スキル不足が30.1%で最多です']],
'interview-pass-reasons':[
 ['面接の評価コメントの約5割に書かれていました','面接の評価コメントの48.1%に書かれていました'],
 ['「伝え方」「人柄・カルチャー」「論理的思考力」「主体性」が約3割ずつ続きます','「伝え方」（33.5%）、「人柄・カルチャー」（30.6%）、「論理的思考力」（28.6%）、「主体性」（28.3%）が続きます'],
 ['割合は1割強ずつですが','割合は12.2〜14.3%ですが'],
 ['書類選考：約3分の2が','書類選考：67.3%が'],
 ['書類選考の評価は、約3分の2が','書類選考の評価は、67.3%が'],
 ['「伝え方」と「論理的思考力」がそれぞれ約3割に増えます','「伝え方」が32.7%、「論理的思考力」が29.8%に増えます'],
 ['「人柄・カルチャー」と「主体性」がそれぞれ約4割に上がり','「人柄・カルチャー」が39.4%、「主体性」が36.6%に上がり'],
 ['「経験が、求める仕事に合っている」が約5割で最も多く','「経験が、求める仕事に合っている」が48.1%で最も多く'],
 ['「伝え方・受け答え」「人柄・カルチャーとの相性」「論理的思考力」「主体性・やり切る力」が約3割ずつです','「伝え方・受け答え」（33.5%）、「人柄・カルチャーとの相性」（30.6%）、「論理的思考力」（28.6%）、「主体性・やり切る力」（28.3%）です'],
 ['「人柄・カルチャーとの相性」と「主体性・やり切る力」がそれぞれ約4割に増え','「人柄・カルチャーとの相性」が39.4%、「主体性・やり切る力」が36.6%に増え']],
'marketer-interview':[
 ['残りの約3分の2には','残りの66.6%には']],
'marketer-salary':[
 ['年収が上がった人は約6割','年収が上がった人は64.2%'],
 ['上がった人は約6割','上がった人は64.2%'],
 ['4割ほどが年収を下げて転職しています','43.8%が年収を下げて転職しています'],
 ['事業会社のマーケターへの転職では9割が上がっています','事業会社のマーケターへの転職では90.9%が上がっています'],
 ['半数の人が420万〜520万円に収まります','ボリュームゾーン（中央50%の範囲）は420万〜520万円です'],
 ['@cell:9割','90.9%'],['@cell:6割弱','56.2%'],['@cell:6割強','66.2%']],
'marketer-market-value':[
 ['年収が上がった人は約6割','年収が上がった人は64.2%']],
'ad-ops-ai-future':[
 ['AIや自動化に触れている求人は約2割ありましたが、必須条件にまで入れている求人はまだ1割未満でした','AIや自動化に触れている求人は22.7%ありましたが、必須条件にまで入れている求人はまだ3.9%でした'],
 ['AIに触れる求人は約2割','AIに触れる求人は22.7%'],
 ['必須条件に入れている求人は、全体の1割未満です','必須条件に入れている求人は、全体の3.9%です']
],
'agency-to-inhouse':[
 ['マーケター職に転職した人の約9割は','マーケター職に転職した人の85.7%は'],
 ['約9割が年収を上げていました','85.7%が年収を上げていました'],
 ['年収が上がった人は約6割でした','年収が上がった人は57.1%でした'],
 ['上がった人は約6割でした','上がった人は57.1%でした'],
 ['市場全体の割合を示すものではありません。割合は「約○割」で示しています。','市場全体の割合を示すものではありません。'],
 ['@cell:約3割','35.7%'],['@cell:約1割','14.3%'],['@cell:約5割','50.0%']
]

};
var list=C[slug];if(!list)return 'no config';
function rep(root,from,to){var tw=d.createTreeWalker(root,NodeFilter.SHOW_TEXT),t,ns=[],full='',map=[];while(t=tw.nextNode()){if(t.parentNode&&/^(SCRIPT|STYLE)$/.test(t.parentNode.nodeName))continue;for(var i=0;i<t.data.length;i++){var ch=t.data[i];if(ch==='⁠'||ch==='​')continue;map.push([ns.length,i]);full+=ch}ns.push(t)}
 var cnt=0,idx;while((idx=full.indexOf(from))>=0){var s=map[idx],e=map[idx+from.length-1];
  var sn=ns[s[0]],en=ns[e[0]];
  if(sn===en){sn.data=sn.data.slice(0,s[1])+to+sn.data.slice(e[1]+1)}else{sn.data=sn.data.slice(0,s[1])+to;for(var k=s[0]+1;k<e[0];k++)ns[k].data='';en.data=en.data.slice(e[1]+1)}
  cnt++;
  /* rebuild */ ns=[];full='';map=[];tw=d.createTreeWalker(root,NodeFilter.SHOW_TEXT);while(t=tw.nextNode()){if(t.parentNode&&/^(SCRIPT|STYLE)$/.test(t.parentNode.nodeName))continue;for(var i2=0;i2<t.data.length;i2++){var c2=t.data[i2];if(c2==='⁠'||c2==='​')continue;map.push([ns.length,i2]);full+=c2}ns.push(t)}
  if(cnt>10)break}
 return cnt}
var log=[];
list.forEach(function(p){var from=p[0],to=p[1];
 if(from.indexOf('@cell:')===0){var v=from.slice(6),n=0;art.querySelectorAll('td,th').forEach(function(c){if(c.textContent.replace(/[⁠​\s]/g,'')===v){c.textContent=to;n++}});log.push(v+'>'+n);return}
 var n=rep(art,from,to);
 d.querySelectorAll('script[type="application/ld+json"]').forEach(function(s){if(s.textContent.indexOf(from)>=0){s.textContent=s.textContent.split(from).join(to);n+=100}});
 log.push(n);
});
/* update date */
var meta=art.querySelector('.mz-meta');var up='';
if(meta){var u=meta.querySelector('.mz-upd');if(!u){u=d.createElement('span');u.className='mz-upd';var rd=meta.querySelector('.mz-read');if(rd)meta.insertBefore(u,rd);else meta.appendChild(u)}u.textContent='更新：2026/12/02';up='upd'}
d.querySelectorAll('script[type="application/ld+json"]').forEach(function(s){try{var j=JSON.parse(s.textContent);var ch=false;(function walk(o){if(!o||typeof o!=='object')return;if(Array.isArray(o)){o.forEach(walk);return}if(/Article|BlogPosting/.test(o['@type']||'')){o.dateModified='2026-12-02';ch=true}Object.keys(o).forEach(function(k){walk(o[k])})})(j);if(ch){s.textContent=JSON.stringify(j);up+=' dm'}}catch(e){up+=' ldERR'}});
return slug+' '+log.join(',')+' '+up;
};
