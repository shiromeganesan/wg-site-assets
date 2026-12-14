// 使い方: node tools/regress.js [対象ページ,カンマ区切り]
// 公開中の site-font.js と、手元の site-font.js で全ページを開き比べ、
// 対象外のページで「見た目が変わった」ものを洗い出す（push 前に必ず実行）。
const {chromium,devices}=require('playwright');const fs=require('fs');const path=require('path');
const LOCAL=fs.readFileSync(process.env.SF||path.join(__dirname,'..','site-font.js'),'utf8');
const PAGES=['/','/about/','/business/','/recruit/','/saas/','/marketing/','/entry/','/company/','/faq/','/voice/','/case-study/','/member/','/member/nozaki/','/member/haraguchi/','/member/watanabe/','/member/shikami/','/customer-experience/','/contact/','/career-sheet/','/regulation/','/privacy/'];
const allow=new Set((process.argv[2]||'').split(',').filter(Boolean));
async function snap(p,u,local){
  await p.unroute(/site-font\.js/).catch(()=>{});
  if(local)await p.route(/site-font\.js/,r=>r.fulfill({body:LOCAL,contentType:'application/javascript'}));
  await p.goto('https://whiteglasses.co.jp'+u+'?v='+Date.now(),{waitUntil:'networkidle',timeout:60000}).catch(()=>{});
  await p.waitForTimeout(3000);
  await p.evaluate(async()=>{for(let y=0;y<document.body.scrollHeight;y+=600){scrollTo(0,y);await new Promise(r=>setTimeout(r,50))}scrollTo(0,0)});
  await p.waitForTimeout(800);
  return p.evaluate(()=>{const vis=e=>{const r=e.getBoundingClientRect();const c=getComputedStyle(e);return r.width>2&&r.height>2&&c.visibility!=='hidden'&&c.opacity!=='0'};
    return {H:document.documentElement.scrollHeight,sw:document.documentElement.scrollWidth,
      img:[...document.querySelectorAll('img')].filter(vis).length,
      sec:[...document.querySelectorAll('.pera1-section')].map(s=>Math.round(s.getBoundingClientRect().height))}});
}
(async()=>{const b=await chromium.launch();const bad=[];const out=[];
const jobs=[];for(const [nm,dv] of [['PC',{viewport:{width:1280,height:900}}],['SP',devices['iPhone SE']]])for(const u of PAGES)jobs.push([nm,dv,u]);
async function worker(){while(jobs.length){const [nm,dv,u]=jobs.shift();const ctx=await b.newContext({...dv,deviceScaleFactor:1});const p=await ctx.newPage();
  await p.route(/googletagmanager|google-analytics|analytics\.google|doubleclick|script\.google\.com/,r=>r.abort());
  try{const a=await snap(p,u,false),c=await snap(p,u,true);
    const d=[];if(c.sw>dv.viewport.width)d.push('横はみ出し '+c.sw);
    if(a.img!==c.img)d.push('表示画像 '+a.img+'→'+c.img);
    if(Math.abs(a.H-c.H)>40)d.push('高さ '+a.H+'→'+c.H);
    let ns=0;a.sec.forEach((h,i)=>{if(c.sec[i]!==undefined&&Math.abs(h-c.sec[i])>40)ns++});if(ns)d.push('変化したセクション '+ns);
    const tag=allow.has(u)||allow.has('*')?'（対象）':'★対象外';
    if(d.length){out.push([nm,u,tag,d.join(' / ')].join(' '));if(!(allow.has(u)||allow.has('*'))||d.some(x=>/はみ出し|画像/.test(x)))bad.push(nm+' '+u)}}catch(e){out.push(nm+' '+u+' ERR '+e.message.slice(0,60))}
  await ctx.close()}}
await Promise.all([1,2,3,4,5,6].map(worker));await b.close();
out.sort().forEach(x=>console.log(x));
console.log(bad.length?'NG: '+bad.join(', '):'OK: 対象外ページの変化なし');process.exit(bad.length?1:0)})();
