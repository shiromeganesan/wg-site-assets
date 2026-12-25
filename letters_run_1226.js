/* 手紙カードの挿入（ペライチの管理画面で実行）。await wgLtrRun(ページID, slug, 'art'|'sec', 保存するか) */
(function(){
var W=function(ms){return new Promise(function(r){setTimeout(r,ms)})};
window.wgLtrRun=async function(id,slug,kind,save){
  var D=window.__wgLtrD,html=D[kind][slug];if(!html)return id+' no-html';
  var f=document.createElement('iframe');f.style.cssText='position:fixed;left:0;top:0;width:1400px;height:900px;z-index:99999;background:#fff';f.src='/landing_pages/edit/'+id;document.body.appendChild(f);
  var ed=null,i,sel=kind==='art'?'article.wgmz .mz-related':slug==='member'?'#wg-mbrel':'#mk-member',msg=[];
  try{
    for(i=0;i<40&&!ed;i++){await W(700);try{[f.contentDocument].concat([].map.call(f.contentDocument.querySelectorAll('iframe'),function(x){try{return x.contentDocument}catch(e){return null}})).forEach(function(d){if(d&&d.querySelector(sel))ed=d})}catch(e){}}
    if(!ed)return id+' '+slug+' 本文が開けない';
    await W(2500);
    f.contentWindow.onbeforeunload=null;
    if(kind==='art'){var c=ed.querySelector('link[rel=canonical]');}
    if(ed.querySelectorAll(sel).length!==1)return id+' '+slug+' 目印が'+ed.querySelectorAll(sel).length+'個';
    if(ed.querySelector('a.wgltr'))return id+' '+slug+' 挿入済み';
    var r=ed.querySelector(sel),n0=ed.body.querySelectorAll('a').length;
    r.insertAdjacentHTML(kind==='art'||slug==='member'?'beforebegin':'afterend',html);
    msg.push('a+'+(ed.body.querySelectorAll('a').length-n0),'card'+ed.querySelectorAll('a.wgltr').length,'h1:'+((ed.querySelector('.wgmz h1,.wgmk h1,h1')||{}).textContent||'').replace(/[\s\u2060]/g,'').slice(0,14));
    if(!save)return id+' '+slug+' 試し '+msg.join(' ');
    var b=f.contentDocument.querySelector('.saveBtn_txt');b=b&&(b.closest('a')||b.parentElement);if(!b)return id+' 保存ボタンなし';
    b.click();var ok=false;for(i=0;i<30&&!ok;i++){await W(500);ok=/保存しました/.test(f.contentDocument.body.innerText)}
    await W(1500);return id+' '+slug+(ok?' 保存OK ':' 保存表示なし ')+msg.join(' ');
  }catch(e){return id+' '+slug+' ERR '+e.message}finally{try{f.contentWindow.onbeforeunload=null}catch(e){}f.remove()}
};
})();
