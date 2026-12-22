const fs=require('fs'),pc=require('postcss'),sp=require('postcss-selector-parser');
const T=['1280','390'].map(w=>JSON.parse(fs.readFileSync(`tok${w}.json`)));
const U=k=>new Set(T.flatMap(t=>t[k]));const C=U('c'),I=U('i'),G=U('t'),A=U('a'),J=U('js');
const av={},an=new Set;A.forEach(x=>{const i=x.indexOf('='),n=x.slice(0,i);an.add(n);(av[n]=av[n]||[]).push(x.slice(i+1))});
const ok=s=>{let k=true;const v=n=>{for(const x of n.nodes||[]){if(!k)return;
 if(x.type==='pseudo'){ if([':not',':has',':is',':where',':matches'].includes(x.value))continue; continue}
 if(x.type==='class'&&!C.has(x.value)&&!J.has(x.value))k=false;
 if(x.type==='id'&&!I.has(x.value)&&!J.has(x.value))k=false;
 if(x.type==='tag'&&!G.has(x.value.toLowerCase())&&!J.has(x.value))k=false;
 if(x.type==='attribute'&&!['style','href','src','class','type'].includes(x.attribute)){const n0=x.attribute;if(!an.has(n0))k=J.has(n0);else if(x.operator==='='&&n0==='data-structure'&&!av[n0].includes(x.value))k=false}
 if(x.nodes&&x.type!=='pseudo')v(x)}};v(s);return k};
const root=pc.parse(fs.readFileSync('../style.css','utf8'));let n=0,m=0,bad=[];
root.walkRules(r=>{if(r.parent.type==='atrule'&&/keyframes/.test(r.parent.name))return;n++;
 const keep=[];sp(a=>a.each(s=>{if(ok(s))keep.push(String(s).trim())})).processSync(r.selector);
 if(!keep.length){r.remove();return}r.selector=keep.join(',');if(/:has\([^)]*\[style/.test(r.selector))bad.push(r.selector);m++});
root.walkComments(c=>c.remove());
for(let i=0;i<3;i++)root.walkAtRules(a=>{if(a.nodes&&!a.nodes.length)a.remove()});
const txt=root.toString();root.walkAtRules(/keyframes/,a=>{if(!new RegExp('animation[^;}]*'+a.params.replace(/[^\w-]/g,'')).test(txt)&&!J.has(a.params))a.remove()});
root.walkDecls(d=>{d.value=d.value.replace(/url\((['"]?)(?!data:|https?:|\/\/)([^'")]+)\1\)/g,(q,a,u)=>`url("${new URL(u,'https://assets.peraichi.com/template_root/v2/template_files/css/style.css')}")`)});
let ff=0;root.walkAtRules('font-face',()=>ff++);const o=root.toString().replace(/\n\s*/g,'');fs.writeFileSync('purged.css',o);
console.log('rules',n,'->',m,'bytes',o.length,'gz',require('zlib').gzipSync(o).length,'fontface',ff,'has[style]',bad,'import',(o.match(/@import[^;]*/g)||[]));
const {execSync}=require('child_process');
