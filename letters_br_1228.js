/* 記事の手紙カードの見出しを、スマホで決まった位置（br.wl）で2行にする（ペライチ管理画面で実行。2026-12-28、社長OK） */
window.__S={"ad-ops": ["支援会社で広告運用を", "3〜5年続けてきた方へ"], "agency-sales": ["支援会社の営業・", "プランナーの方へ"], "sales-keep": ["広告を売る仕事を", "続けてきた方へ"], "big-budget": ["大きな予算の案件を", "率いている方へ"], "full-funnel": ["提案から運用まで、", "ひとりで担ってきた方へ"], "maker-ops": ["つくるのも、回すのも", "自分という方へ"], "creative": ["制作・ディレクションを", "続けてきた方へ"], "media": ["テレビ・映像・エンタメの", "現場で働いてきた方へ"], "editor": ["書く人から、数字を", "持つ人になった方へ"], "tech-director": ["技術の話も分かる", "ディレクターの方へ"], "brand-side": ["SNSやPRで、", "商品を広めてきた方へ"], "event": ["イベントや展示会を、", "つくってきた方へ"], "retail": ["小売の販促やデータを", "売ってきた方へ"], "solo-marketer": ["事業会社でひとり、", "マーケティングを担う方へ"], "ec": ["ECの売上を、", "つくってきた方へ"], "crm": ["CRMやLINEで、お客様と", "向き合ってきた方へ"], "saas": ["SaaSのセールス・", "カスタマーサクセスの方へ"], "research": ["調査や分析を、", "長く続けてきた方へ"], "ai-lead": ["社内のAI活用を、", "任されている方へ"], "career-change": ["営業・接客から、", "この業界を目指す方へ"], "other-industry": ["まったく違う業界から、", "ここに来た方へ"], "many-clients": ["担当社数が多すぎる", "広告運用の方へ"], "first-year": ["入社して1年たたずに、", "次を考え始めた方へ"], "stay-top": ["今の会社で、上を", "目指すと決めた方へ"], "not-now": ["転職する気は、", "今のところない方へ"], "to-inhouse": ["事業会社に行きたい、", "でも今ではない気がする方へ"], "manager": ["役職がついて、", "現場から離れた方へ"], "two-skills": ["前の仕事も今の仕事も、", "手放したくない方へ"], "favorite": ["好きな業界で、", "仕事をしたい方へ"], "not-that-way": ["経歴だけで、行き先を", "決められたくない方へ"], "many-jobs": ["転職の回数が、", "気になっている方へ"], "back-to-team": ["独立や起業を経て、", "組織に戻った方へ"], "transferred": ["異動や転職で、好きだった", "仕事から離れた方へ"], "deadline": ["退職日が、", "先に決まっている方へ"], "offers": ["内定をもらって、", "決めきれない方へ"]};
window.__br=async function(slug,id,save){
 const W=ms=>new Promise(r=>setTimeout(r,ms)),f=document.createElement('iframe');f.style.cssText='position:fixed;left:0;top:0;width:1400px;height:900px;z-index:99999;background:#fff';f.src='/landing_pages/edit/'+id;document.body.appendChild(f);let ed=null;
 try{for(let i=0;i<60&&!ed;i++){await W(700);try{[f.contentDocument,...[...f.contentDocument.querySelectorAll('iframe')].map(x=>{try{return x.contentDocument}catch(e){return null}})].forEach(d=>{if(d&&d.querySelector('article.wgmz a.wgltr .t'))ed=d})}catch(e){}}
  if(!ed)return slug+' NG 本文が開けない';await W(3000);f.contentWindow.onbeforeunload=null;
  if(!ed.body.innerHTML.includes('magazine-'+slug))return slug+' NG 別のページ';
  const a=ed.querySelectorAll('article.wgmz a.wgltr');if(a.length!==1)return slug+' NG カード'+a.length;
  const t=a[0].querySelector('.t'),g=window.__S[a[0].dataset.wgltr];if(!g)return slug+' NG 区切りなし';
  if(t.querySelector('br.wl'))return slug+' 済み';
  if(t.textContent.replace(/[\s\u2060\u200b]/g,'')!==g.join(''))return slug+' NG 文言違い '+t.textContent;
  t.innerHTML=g[0]+'<br class="wl">\u200b'+g[1];
  if(/wg_stamp_/.test(a[0].outerHTML))return slug+' NG 旧写真';
  if(!save)return '試し '+slug+' '+g.join('|');
  let b=f.contentDocument.querySelector('.saveBtn_txt');b=b&&(b.closest('a')||b.parentElement);if(!b)return slug+' NG 保存ボタンなし';
  b.click();let ok=false,wn=false;for(let i=0;i<50&&!ok&&!wn;i++){await W(500);const x=f.contentDocument.body.innerText;ok=/保存しました/.test(x);wn=/他画面での編集/.test(x)}
  await W(1500);return (wn?'NG 警告 ':ok?'保存OK ':'NG 保存表示なし ')+slug;
 }catch(e){return slug+' NG '+e.message}finally{try{f.contentWindow.onbeforeunload=null}catch(e){}f.remove()}
};
window.__gob=async function(L,save){window.__R=[];window.__done=false;for(const x of L)window.__R.push(await window.__br(x[0],x[1],save));window.__done=true};
