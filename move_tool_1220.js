// 2026-12-20 marketer-salary：年収チェックのツールを最初の見出しへ移動し、要点ボックスに入口を追加
// ペライチ編集画面で (0,eval)(await (await fetch('https://raw.githubusercontent.com/shiromeganesan/wg-site-assets/main/move_tool_1220.js?'+Date.now())).text()) → 保存
(function(){
const fr=[...document.querySelectorAll('iframe')].find(f=>{try{return f.contentDocument.querySelector('article.wgmz')}catch(e){return false}});
if(!fr)return 'noframe';
const d=fr.contentDocument,A=d.querySelector('article.wgmz'),log=[];
const h=A.querySelector('h2#mz-tool');if(!h)return 'notool';
const lead=h.nextElementSibling,box=lead&&lead.nextElementSibling;
if(!lead||lead.tagName!='P'||!box||!box.classList.contains('mz-tool'))return 'shape?';
const first=A.querySelector('h2#mz-a1');if(!first)return 'no-a1';
if(first.previousElementSibling!==box){first.before(h,lead,box);log.push('moved')}else log.push('already');
const fb=box.querySelector('.mzt-fb');if(fb&&/上の2つの表/.test(fb.textContent)){fb.textContent=fb.textContent.replace('上の2つの表','この下の2つの表');log.push('fb')}
const toc=A.querySelector('.mz-toc');if(toc){const a=toc.querySelector('a[href="#mz-tool"]'),b=toc.querySelector('a[href="#mz-a1"]');
 if(a&&b){const la=a.closest('li'),lb=b.closest('li');if(la&&lb&&la.nextElementSibling!==lb){lb.before(la);log.push('toc')}}}
const sum=A.querySelector('.mz-sum');if(sum&&!sum.querySelector('.mz-tool-jump')){sum.insertAdjacentHTML('beforeend','<p class="mz-tool-jump"><a href="#mz-tool">→ 自分の年齢・職種で、年収の目安をチェックする（約10秒）</a></p>');log.push('jump')}
return log.join(',');
})()
