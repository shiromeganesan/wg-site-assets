/* 2026-12-06 白メガネTVのPRバナーを v3（広告・マーケティング・SaaS業界）に差し替え。編集画面で window.__prSwap() */
window.__prSwap=function(){
  var NEW='https://shiromeganesan.github.io/wg-site-assets/pr_shiromegane_tv_v3.jpg';
  var n=0;document.querySelectorAll('iframe').forEach(function(f){try{var d=f.contentDocument;if(!d)return;
    d.querySelectorAll('img').forEach(function(im){var s=im.getAttribute('src')||'';if(s.indexOf('pr_shiromegane_tv_v2')<0)return;
      im.setAttribute('src',NEW);if(im.getAttribute('srcset'))im.removeAttribute('srcset');
      var a=im.getAttribute('alt')||'';im.setAttribute('alt',a.split('インターネットサービス業界').join('SaaS業界'));n++});
  }catch(e){}});return n;
};
