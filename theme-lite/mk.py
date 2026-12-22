import json
T=[json.load(open(f'tok{w}.json')) for w in(1280,390)]
ds=sorted({x.split('=',1)[1] for t in T for x in t['a'] if x.startswith('data-structure=')})
css=open('purged.css').read()
js=open('/home/claude/wg-site-assets/mz.js',encoding='utf-8').read()
h='''/*theme lite 20261222: 土台のテーマCSS（7.3MB）を、記事で使う指定だけの版（約68KB）に入れ替える。元のCSSにある :has([style=…]) が、文字を1か所直すたびにページ全体の書式を計算し直させていたため。知らない部品（data-structure）があるページは元に戻す。作り方は theme-lite/README.md*/
(function(){try{if(!/^\\/magazine\\/[^\\/]+/.test(location.pathname))return;var l=document.querySelector('link[rel="stylesheet"][href*="template_files/css/style.css"]');if(!l||document.getElementById('wg-themelite'))return;var OK=%s;var s=document.createElement('style');s.id='wg-themelite';s.textContent=%s;l.parentNode.insertBefore(s,l.nextSibling);l.disabled=true;document.addEventListener('DOMContentLoaded',function(){try{if([].some.call(document.querySelectorAll('[data-structure]'),function(e){return OK.indexOf(e.getAttribute('data-structure'))<0})){l.disabled=false;s.remove()}}catch(e){}})}catch(e){}})();
'''%(json.dumps(ds),json.dumps(css,ensure_ascii=False).replace('</','<\\/'))
open('mz.new.js','w',encoding='utf-8').write(h+js);print(ds,len(h),len(js))
