/* 2026-12-06 共通スクリプト wg-jbr の照合用文字列を「SaaS業界に」に。編集画面で window.__jbrFix()。埋め込みブロックのソースは div.pera1-editable のテキストノード */
window.__jbrFix=function(){
  var n=0,found=0;document.querySelectorAll('iframe').forEach(function(f){try{var d=f.contentDocument;if(!d||!d.body)return;
    var w=d.createTreeWalker(d.body,NodeFilter.SHOW_TEXT),t;
    while(t=w.nextNode()){var v=t.nodeValue;if(v.indexOf('var wsrc')<0)continue;found++;
      if(v.indexOf('インターネットサービス業界に')<0)continue;
      t.nodeValue=v.split('インターネットサービス業界に').join('SaaS業界に');n++}
  }catch(e){}});return found+'/'+n;
};
