/* 2026-12-06 共通スクリプト wg-jbr の照合用文字列を「SaaS業界に」に。編集画面で window.__jbrFix() */
window.__jbrFix=function(){
  var n=0,found=0;document.querySelectorAll('iframe').forEach(function(f){try{var d=f.contentDocument;if(!d)return;
    d.querySelectorAll('script').forEach(function(s){var t=s.textContent;if(t.indexOf('var wsrc=')<0)return;found++;
      if(t.indexOf('インターネットサービス業界に')<0)return;
      s.textContent=t.split('|インターネットサービス業界に|').join('|SaaS業界に|').split('インターネットサービス業界に').join('SaaS業界に');n++});
  }catch(e){}});return found+'/'+n;
};
