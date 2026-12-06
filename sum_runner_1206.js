/* 2026-12-06 記事冒頭に「この記事の要点」(.mz-sum) を入れる。編集画面で window.__sumRun(id) */
window.__sumRun=async function(id){
  var pack=await fetch('https://raw.githubusercontent.com/shiromeganesan/wg-site-assets/main/sum_pack_1206.json?'+Date.now()).then(function(r){return r.json()});
  var it=pack[id]; if(!it) return 'no pack '+id;
  var doc=null; var fr=document.querySelectorAll('iframe');
  for(var i=0;i<fr.length;i++){try{var d=fr[i].contentDocument; if(d&&d.querySelector('article.wgmz')){doc=d;break}}catch(e){}}
  if(!doc) return 'no article';
  var a=doc.querySelector('article.wgmz');
  a.querySelectorAll('.mz-sum').forEach(function(x){x.remove()});
  var toc=a.querySelector('nav.mz-toc');
  var before=function(el){return !toc||(el.compareDocumentPosition(toc)&Node.DOCUMENT_POSITION_FOLLOWING)};
  var anc=a.querySelector('figure.mz-illu');
  if(!anc||!before(anc)){
    anc=null; var meta=a.querySelector('p.mz-meta'); var ps=a.querySelectorAll('p');
    for(var j=0;j<ps.length;j++){var p=ps[j]; if(p.closest('.mz-tags,.mz-brand,.mz-box,.mz-kpi,figure,nav')) continue; if(p.classList.length&&!p.classList.contains('wg-rb')) continue; if(meta&&!(meta.compareDocumentPosition(p)&Node.DOCUMENT_POSITION_FOLLOWING)) continue; if(p.textContent.trim().length<30) continue; anc=p; break}
  }
  if(!anc) return 'no anchor';
  anc.insertAdjacentHTML('afterend',it.html);
  var s=a.querySelector('.mz-sum'); var prev=s.previousElementSibling;
  return it.slug+' | after: '+prev.tagName+'.'+(prev.className||'')+' | '+prev.textContent.trim().slice(0,30);
};
