/* 法務（長谷川さん）の回答3件の反映：手紙35通の注記・本文、相談枠5記事、/member/nozaki/（ペライチ管理画面で実行。2026-12-28、社長OK） */
window.__wgx=async function(id,must,reps,extra,save){
 const W=ms=>new Promise(r=>setTimeout(r,ms)),f=document.createElement('iframe');f.style.cssText='position:fixed;left:0;top:0;width:1400px;height:900px;z-index:99999;background:#fff';f.src='/landing_pages/edit/'+id;document.body.appendChild(f);let ed=null,msg=[];
 try{for(let i=0;i<60&&!ed;i++){await W(700);try{[f.contentDocument,...[...f.contentDocument.querySelectorAll('iframe')].map(x=>{try{return x.contentDocument}catch(e){return null}})].forEach(d=>{if(d&&d.querySelector(must))ed=d})}catch(e){}}
  if(!ed)return id+' NG 本文が開けない';await W(3000);f.contentWindow.onbeforeunload=null;
  for(const [sel,a,b,n] of reps){const els=[...ed.querySelectorAll(sel)].filter(e=>e.innerHTML.includes(a));
   if(els.length!==(n||1))return id+' NG 件数 '+els.length+' '+a.slice(0,16);
   for(const e of els){if(e.innerHTML.split(a).length!==2)return id+' NG 重複 '+a.slice(0,16);e.innerHTML=e.innerHTML.replace(a,()=>b)}msg.push(els.length)}
  if(extra){const r=extra(ed);if(/NG/.test(r))return id+' '+r;msg.push(r)}
  if(!save)return id+' 試しOK '+msg.join(',');
  let b=f.contentDocument.querySelector('.saveBtn_txt');b=b&&(b.closest('a')||b.parentElement);if(!b)return id+' NG 保存ボタンなし';
  b.click();let ok=false,wn=false;for(let i=0;i<50&&!ok&&!wn;i++){await W(500);const x=f.contentDocument.body.innerText;ok=/保存しました/.test(x);wn=/他画面での編集/.test(x)}
  await W(6000);return id+(wn?' NG 警告':ok?' 保存OK ':' NG 保存表示なし ')+msg.join(',')+' '+new Date().toLocaleTimeString('ja-JP');
 }catch(e){return id+' NG '+e.message}finally{try{f.contentWindow.onbeforeunload=null}catch(e){}f.remove()}
};
const N0='担当者は、ご経歴とご希望に合わせて決まります。',N1='担当者は、ご経歴とご希望に合わせて決まるため、掲載のコンサルタントとは別の者が担当する場合があります。',af=['.mz-adv p.af',N0,N1];
window.__J={
salary:[2485108,'.mz-adv[data-adv="shikami"] a[href*="marketer-salary-mid"]',[af,['.mz-adv p.ax','企業が提示年収を決める場に、何度も同席してきました。','企業と求職者の両方を担当し、企業が提示年収を決める場にも同席してきました。']]],
stay:[2490673,'.mz-adv a[href*="agency-stay-or-leave-mid"]',[af,['.mz-adv p.ax','90分のキャリア設計面談で、求人を見るのは終盤の20分だけです。','私のキャリア設計面談では、90分のうち求人を見るのは終盤の20分ほどです。']]],
inhouse:[2485107,'.mz-adv a[href*="agency-to-inhouse-mid"]',[af,['.mz-adv p.ax','事業会社のマーケティング内製化を、コンサルタントとして3年半支援してきました。','ホワイトグラッシーズに入る前に、コンサルタントとして3年半、事業会社のマーケティング内製化を支援してきました。']]],
reject:[2487965,'.mz-adv a[href*="interview-rejection-reasons-mid"]',[af]],
jobs:[2489708,'.mz-adv a[href*="digital-marketing-jobs-mid"]',[af]],
letters:[2500661,'#wglt #to-deadline',[
['#to-deadline .paper>p','ほかの会社なら仕事や条件がどう違うか、私が並べてお見せします。','ご紹介できる求人があれば、仕事や条件の違いを一緒に比べます。'],
['#to-first-year .paper>p','紙に書くより先に、離れることを考えてください。','紙に書くより先に、まず休むことを考えてください。医師や、会社の相談窓口にも頼ってください。'],
['#to-brand-side .paper>p','任される範囲が変わります。','任される範囲が変わります。選考で話すときは、お客様の名前や公開していない数字は伏せてください。'],
['#to-media .paper>p','私は、広告の会社とメディア事業の会社、両方で働いてきました。','私は、広告の仕事とメディア事業の仕事、両方を経験してきました。'],
['#to-ec .paper>p','私は、事業会社が自分たちの手でマーケティングを回せるようにする支援を、3年半続けてきました。','私はホワイトグラッシーズに入る前に、事業会社が自分たちの手でマーケティングを回せるようにする支援を、3年半していました。'],
['#to-crm .paper>p','私は、事業会社が自分たちで運用できるようにする支援をしてきました。','私はホワイトグラッシーズに入る前に、事業会社が自分たちで運用できるようにする支援をしていました。'],
['#to-to-inhouse .paper>p','やり切ってからで大丈夫です。','やり切った話が、選考での材料になります。'],
['#to-to-inhouse .paper>p','待つあいだに席が埋まります。','待つあいだに席が埋まることもあります。'],
['#to-not-that-way .paper>p','書く順番を変えるだけで、声のかかり方は変わります。','書く順番を変えると、声のかかり方が変わることがあります。'],
['#to-many-jobs .paper>p','この順番にするだけで、質問の中身が変わります。','この順番にすると、質問の中身が変わりやすくなります。'],
['#wglt a.bt small','無料・約2分','無料・入力は約2分',36]],
 ed=>{const g=ed.querySelector('#wglt'),a=[...g.querySelectorAll('article.lt .an>a.bt')];if(a.length!==35||g.querySelector('.nt'))return 'NG 注記 '+a.length;
  a.forEach(x=>x.insertAdjacentHTML('afterend','<p class="nt">担当者は、ご経歴とご希望に合わせて決まるため、手紙の差出人とは別の者が担当する<span class="nb">場合があります。</span></p>'));
  const st=g.querySelector('style');if(!st||!st.textContent.includes('@font-face'))return 'NG style';
  st.insertAdjacentHTML('afterend','<style id="wg-letnote">@font-face{font-family:"WG Letter";src:url(data:font/woff2;base64,d09GMgABAAAAAAO4AA8AAAAABpwAAANjAAMcKAAAAAAAAAAAAAAAAAAAAAAAAAAAGyAcIAZgADQRCAqDXIMuATYCJAMGCwYABCAFhBAHIBckGAYbYwUgrgd4QzL1WxRotxG67fAEF1sdXmFs60nYP1ToxwPffr/uvBnUknjWxKGKWco/cgiJEEmESEiqyavsbt0/tD//blAV/MEmpgc4rq2mn+MaoA8QNkHu7rcvSFqcQhJoEAWoHY2r2fNDZJLYoAQ4fgPUSJib73KDLbUXGGr/zf/l9M7ODnRs/IBHfCJr0FpNC8e0XrZBEgtkcgmdnVDAvWhZYJB6orGusF/IKm13/vUElGpSAoeNLR0hIkF+QHI9xvPwFwTJ9jGuAEzRu8IuzGIAgEJAi00b3YYOcL1orARs7P+JtId4AQgQXrMntPEjg/Lr+QX4AW2ANByY6/8v4L8g2CFcbxTAScxyhEtGJRAHAuIeR/IixlnNGuY6lMly4tJ+Um6mKGY6gtUz1jAeOtZArqEXcvU1kN2u0HSMvEhsdc+u57T65nrH9rK1kGuRkxfVJEoq+dzq6hGtsQ7z8fFqHXMZD+EsR9QO1olLrE1OvjgcU+xiPdO4E0Uxakc8mc6v1nkaDtw0ZVBQHEeV28jmHNb4Z5mbjnsTffQU4bCplO3Djw1EWKdo9X/OfmmpfXGe3JTBeNlFH36voXMTH2vQIQsmHg11JOKicdR9k5Q05NfFg3gZ/q5lyWH9oDBA2r8cxRMcE8n/iZ2rr+7pcVEKGPrV0yP4JHf76JfsMtgADWWy7mhGdZh6DR6vQIcNra3oh7TKzZDScfSMyhWftdJTRYgQqsugN4QeTIxcrNhXogmObLLDk4wSl8h3SksaI0yGmanA4T4TEZ9lxKB/w8ugQkuGj3mNiOtyACAgNomeKW7kIjSar8VV2At42QmtB7y813F8n/y/8Tk+oEgGAmnv75O+BMjXvx0gPKEQL2QOIovpkINbRTb5hUQGHHOkg37/dKbSNx0NOy8mGV1gNPSrKtQdJxiiUHl0HAbLVDEzMTNV8YlFqfjA4qhUirg0FU84MgJLUfFKp+BRCKaKGxYTmwAbTqe47JdVhp2xMQYnelkW3AhBIRmjKWQmEsZgGTefX9t1r1bcmoZ/awqJY5G8ozAsIoxubmRqamLv0ad7H/Zt1aLCIfStfuh+jkJWeezKBk00jMV02GIAU0WHfZgjGyNz3baBH0Tz6feYoRrg37PxIn3mzR9TJhB+PjndaQAAAA==) format("woff2");font-weight:400 700;font-display:block;unicode-range:U+4F0F}html body #wglt#wglt .an .nt{margin:10px 0 0!important;font-size:12.5px!important;line-height:1.7!important;color:#566374!important}html body #wglt#wglt .an .nt .nb{display:inline-flex!important;white-space:nowrap!important}</style>');
  return '注記35'}],
nozaki:[2480944,'[data-wgmp] #wg-story',[['.wgmp-tl li p','大型案件を担当しながら、','大手企業の案件を担当しながら、'],['.wgmp-tl li .b','キャリア設計面談は10,000\u2060人\u2060以\u2060上','キャリア設計面談は、前職から通算で10,000\u2060人\u2060以\u2060上']]]
};
window.__run=async(ks,save)=>{window.__R=[];window.__done=false;for(const k of ks){const j=window.__J[k];window.__R.push(k+' '+await window.__wgx(j[0],j[1],j[2],j[3],save))}window.__done=true};
