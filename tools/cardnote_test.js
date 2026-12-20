/* cardnote-sp 20261221: magazine list SP cards like note/X timeline - no box, title left, square thumb right, category + NEW, small heart in meta row */
(function(){
  if(!/\/magazine\/?$/.test(location.pathname))return;
  var C='html body .wgmz:not(#zc0):not(#zc1):not(#zc2) .mz-cards>a.mz-card:not(.mz-feat):not(.mz-off)';
  var CSS='@media (max-width:600px){'
  +'html body .wgmz:not(#zc0):not(#zc1):not(#zc2) .mz-cards:has(>a.mz-card:not(.mz-feat)){row-gap:0!important;gap:0!important}'
  +C+'{display:grid!important;grid-template-columns:minmax(0,1fr) 84px!important;grid-template-rows:auto auto 1fr!important;column-gap:14px!important;row-gap:0!important;padding:16px 2px!important;border:0!important;border-bottom:1px solid #e6ebf1!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;align-items:start!important;transition:background-color .15s;-webkit-tap-highlight-color:transparent}'
  +C+':active{background:#f3f6fa!important}'+C+' .mz-fside{display:contents!important}'
  +C+'>.mz-eyec,'+C+' .mz-fside>.mz-eyec{grid-column:2!important;grid-row:1/4!important;justify-self:start!important;width:240px!important;max-width:none!important;height:126px!important;aspect-ratio:auto!important;object-fit:fill!important;border-radius:0!important;margin:2px 0 -42px!important;clip-path:inset(21px 12px 21px 144px round 6px)!important;-webkit-clip-path:inset(21px 12px 21px 144px round 6px)!important;transform:translate(-144px,-21px)!important;background:#0b2e63!important}'
  +C+'>.mz-tags,'+C+' .mz-fside>.mz-tags{display:flex!important;grid-column:1!important;grid-row:1!important;gap:6px!important;align-items:center!important;margin:0 0 4px!important;padding:0!important;flex-wrap:nowrap!important;overflow:hidden!important}'
  +C+'>.mz-tags>*,'+C+' .mz-fside>.mz-tags>*{display:none!important}'
  +C+'>.mz-tags>:first-child,'+C+'>.mz-tags>.mz-new,'+C+' .mz-fside>.mz-tags>:first-child,'+C+' .mz-fside>.mz-tags>.mz-new{display:inline-block!important;background:none!important;border:0!important;padding:0!important;margin:0!important;font-family:"Noto Sans JP","Hiragino Sans",sans-serif!important;font-size:11px!important;font-weight:700!important;letter-spacing:.04em!important;color:#0670bd!important;line-height:1.4!important;white-space:nowrap!important}'
  +C+'>.mz-tags>.mz-new,'+C+' .mz-fside>.mz-tags>.mz-new{order:2;background:#063067!important;color:#fff!important;font-size:9.5px!important;padding:1px 7px!important;border-radius:999px!important;letter-spacing:.06em!important}'
  +C+'>p.mz-ct{grid-column:1!important;grid-row:2!important;margin:0!important;font-size:15px!important;line-height:1.55!important}'
  +C+'>p.mz-cd.mzph,'+C+' .mz-fside>p.mz-cd{grid-column:1!important;grid-row:3!important;display:flex!important;align-items:center!important;margin:8px 0 0!important;font-size:11.5px!important;color:#8a95a5!important;line-height:1.4!important;letter-spacing:.02em!important}'
  +C+'>p.mz-cd.mzph .mz-cl,'+C+' .mz-fside>p.mz-cd .mz-cl{float:none!important;display:inline-flex!important;position:static!important;transform:none!important;margin:-10px -8px -10px auto!important;padding:10px 8px!important;gap:4px!important;top:auto!important;width:auto!important;min-width:44px!important;justify-content:flex-end!important;color:#8a95a5!important;font-size:12px!important;font-weight:500!important}'
  +C+' .mz-cl .mzi{width:15px!important;height:15px!important;top:0!important}'
  +C+' .mz-cl .mzi .hh{fill:#fff!important;stroke:#8a95a5!important}'
  +C+' .mz-cl.on .mzi .hh{fill:#E8467C!important;stroke:#E8467C!important}'
  +C+' .mz-cl .mz-cl-n{color:#8a95a5!important;font-variant-numeric:tabular-nums;min-width:2ch;text-align:left}'
  +C+' .mz-cl.on .mz-cl-n{color:#C92F65!important}'
  +C+' .mz-cd-l{display:none!important}'
  +'}'+'html body .wgmz .mz-tags>.mz-new{display:none}html body .wgmz .mz-cd-s{display:none}@media (max-width:600px){'+C+' .mz-cd-s{display:inline!important}}';
  function css(){if(document.getElementById('wg-cardnote-css'))return;var s=document.createElement('style');s.id='wg-cardnote-css';s.textContent=CSS;(document.head||document.documentElement).appendChild(s);}
  var now=new Date();
  function run(){
    css();
    var cs=document.querySelectorAll('.wgmz .mz-cards>a.mz-card');
    for(var i=0;i<cs.length;i++){var a=cs[i],p=a.querySelector('p.mz-cd.mzph')||a.querySelector('p.mz-cd');if(!p||p.getAttribute('data-wgcn'))continue;
      var w=document.createTreeWalker(p,4),n,d=null;while((n=w.nextNode())){if(n.parentNode.closest&&n.parentNode.closest('.mz-cl'))continue;var m=n.data.match(/(\d{4})\/(\d{1,2})\/(\d{1,2})/);if(m){d=new Date(+m[1],m[2]-1,+m[3]);break}}
      if(!d)continue;p.setAttribute('data-wgcn','1');
      var age=(now-d)/864e5,tg=a.querySelector('.mz-tags');
      if(age>=-1&&age<=7&&!/更新/.test(n.data)&&tg&&!tg.querySelector('.mz-new')){var s=document.createElement('b');s.className='mz-new';s.textContent='NEW';tg.appendChild(s)}
      var lg=document.createElement('span');lg.className='mz-cd-l';n.parentNode.insertBefore(lg,n);lg.appendChild(n);var sp=document.createElement('span');sp.className='mz-cd-s';sp.textContent=(d.getMonth()+1)+'/'+d.getDate();lg.parentNode.insertBefore(sp,lg);}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
  setTimeout(run,800);setTimeout(run,2000);
})();
