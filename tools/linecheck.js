// 使い方: node tools/linecheck.js [ページ,カンマ区切り] [--local]
// チラつき禁止（2026-12-20 白メガネ社長）。ページを開き、画面が見えてから9秒間、
// 見えている文章ブロックの「行の切れ目」と要素の位置・大きさを毎フレーム記録する。
// 1つでも変化したら NG（終了コード1）。--local で手元の site-font.js と forms/*.js を差し込んで確かめる。
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
const ALL=['/','/about/','/business/','/recruit/','/saas/','/marketing/','/entry/','/company/','/faq/','/voice/','/case-study/','/member/','/member/nozaki/','/member/haraguchi/','/member/watanabe/','/member/shikami/','/customer-experience/','/contact/','/career-sheet/','/magazine/'];
const arg=(process.argv[2]&&!process.argv[2].startsWith('--'))?process.argv[2]:'';const PAGES=arg?arg.split(','):ALL;const LOCAL=process.argv.includes('--local');
const R=path.join(__dirname,'..');
(async()=>{const b=await chromium.launch();const bad=[];
for(const [nm,vp] of [['PC',{width:1440,height:900}],['SP',{width:390,height:844}]])for(const u of PAGES){
 const ctx=await b.newContext({viewport:vp,deviceScaleFactor:1,isMobile:nm==='SP',hasTouch:nm==='SP'});const p=await ctx.newPage();
 await p.route(/googletagmanager|google-analytics|analytics\.google|doubleclick|a=(view|like)/,r=>r.abort());
 if(LOCAL){await p.route(/site-font\.js/,r=>r.fulfill({body:fs.readFileSync(path.join(R,'site-font.js'),'utf8'),contentType:'application/javascript'}));
  await p.route(/wg-site-assets\/jbr\/\w+\.js/,r=>{const f=r.request().url().match(/jbr\/(\w+)\.js/)[1];const fp=path.join(R,'jbr',f+'.js');if(fs.existsSync(fp))r.fulfill({body:fs.readFileSync(fp,'utf8'),contentType:'application/javascript'});else r.continue()});
  await p.route(/forms\/(entform|bizform)\.js/,r=>{const f=r.request().url().match(/forms\/(\w+)\.js/)[1];r.fulfill({body:fs.readFileSync(path.join(R,'forms',f+'.js'),'utf8'),contentType:'application/javascript'})})}
 await p.addInitScript(()=>{window.__C=[];window.__T={};const t0=performance.now();let first=null,prev=null;
  const sig=()=>{const out=[];const H=innerHeight;document.querySelectorAll('p,li,h1,h2,h3,dd,td,a,button,label,figcaption').forEach((e,i)=>{if(e.closest('header,nav,[class*=floating]'))return;const r=e.getBoundingClientRect();if(!r.width||r.top>H-8||r.bottom<8)return;const cs=getComputedStyle(e);if(cs.visibility==='hidden'||cs.opacity==='0')return;const rg=document.createRange();rg.selectNodeContents(e);const LM={};[...rg.getClientRects()].filter(x=>x.width>1).forEach(x=>{const t=Math.round((x.top-r.top)/4);const o=LM[t]||(LM[t]=[1e9,-1e9]);o[0]=Math.min(o[0],x.left);o[1]=Math.max(o[1],x.right)});const lines=Object.keys(LM).sort((a,b)=>a-b).map(k=>k+'/'+Math.round(LM[k][0]-r.left)+'-'+Math.round(LM[k][1]-r.left)).join(';');window.__T[i]=(e.tagName+' '+(e.textContent||'').replace(/[\s\u2060]+/g,'').slice(0,24));out.push(i+':'+Math.round(r.left)+','+Math.round(r.top+scrollY)+','+Math.round(r.width)+','+Math.round(r.height)+'L'+lines+'f'+cs.fontSize+cs.fontFamily.slice(0,6))});return out};
  const vis=()=>document.body&&getComputedStyle(document.body).visibility!=='hidden'&&parseFloat(getComputedStyle(document.body).opacity)>0.05&&getComputedStyle(document.documentElement).visibility!=='hidden';
  const tick=()=>{const now=performance.now()-t0;if(vis()){const s=sig();if(first===null){first=now;prev=s}else{const m=new Map(prev.map(x=>[x.split(':')[0],x]));s.forEach(x=>{const k=x.split(':')[0];if(m.has(k)&&m.get(k)!==x)window.__C.push([Math.round(now-first),window.__T[k],m.get(k),x])});prev=s}}if(now<(first===null?15000:first+9000))requestAnimationFrame(tick)};requestAnimationFrame(tick)});
 await p.goto('https://whiteglasses.co.jp'+u+'?v='+Date.now(),{waitUntil:'load',timeout:60000}).catch(()=>{});await p.waitForTimeout(11000);
 const C=await p.evaluate(()=>window.__C).catch(()=>['ERR']);const n=C.length;
 console.log(nm,u,n?('NG 変化'+n+'回 例: '+JSON.stringify(C.slice(0,2))):'OK');if(n)bad.push(nm+' '+u);await ctx.close()}
await b.close();if(bad.length){console.log('チラつきあり: '+bad.join(', '));process.exit(1)}else console.log('OK: チラつき0件')})();
