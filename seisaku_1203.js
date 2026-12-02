(function(d){var A=d.querySelector('article.wgmz');var P=[['支援会社や制作会社など外部パートナーのディレクション','外部の支援会社のディレクション'],['外部パートナー（支援会社・制作会社など）のディレクション','外部の支援会社のディレクション'],['支援会社や制作会社をディレクションする側になりやすい','外部の支援会社をディレクションする側になりやすい']];var n=0;
var w=d.createTreeWalker(A,NodeFilter.SHOW_TEXT),t;while(t=w.nextNode()){P.forEach(function(p){if(t.nodeValue.indexOf(p[0])>=0){t.nodeValue=t.nodeValue.split(p[0]).join(p[1]);n++;}});}
d.querySelectorAll('script[type="application/ld+json"]').forEach(function(s){P.forEach(function(p){if(s.textContent.indexOf(p[0])>=0){s.textContent=s.textContent.split(p[0]).join(p[1]);n++;}})});
return 'n'+n+' left'+(A.textContent.match(/制作会社/g)||[]).length;})
