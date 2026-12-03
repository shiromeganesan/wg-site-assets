(async(file)=>{const j=await fetch('https://raw.githubusercontent.com/shiromeganesan/wg-site-assets/main/'+file+'?'+Date.now()).then(r=>r.json());
const d=[...document.querySelectorAll('iframe')].map(f=>{try{return f.contentDocument}catch(e){return null}}).find(x=>x&&x.querySelector('article.wgmz'));
const a=d.querySelector('article.wgmz');let h=a.innerHTML;const out=[];
for(const [o,n] of j.one){const c=h.split(o).length-1;out.push(c);if(c===1)h=h.replace(o,()=>n);}
for(const [o,n] of j.all){const c=h.split(o).length-1;out.push('a'+c);h=h.split(o).join(n);}
if(out.some(x=>x===0||(typeof x==='number'&&x>1)))return 'ABORT '+out.join(',');
a.innerHTML=h;return 'ok '+out.join(',');})
