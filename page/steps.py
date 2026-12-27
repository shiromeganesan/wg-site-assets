# 事前アンケート：全ステップを実際に進めて、今までの方式と保存方式で同じ内容・同じ送信になるかを比べる（送信は途中で止める）
import sys,re
P=sys.modules['__main__']
FILL="""()=>{const s=[...document.querySelectorAll('#wgcs-form .step')].find(x=>!x.hidden);const seen={};s.querySelectorAll('input,select,textarea').forEach(e=>{if(!e.offsetHeight&&e.type!='radio'&&e.type!='checkbox')return;if(e.name=='website'||e.type=='file')return;e.disabled=false;if(e.type=='radio'||e.type=='checkbox'){if(!seen[e.name]){seen[e.name]=1;if(!e.checked)e.click()}}else if(e.tagName=='SELECT'){e.selectedIndex=Math.min(2,e.options.length-1);e.dispatchEvent(new Event('change',{bubbles:true}))}else{const l=(e.closest('.q')||e.parentNode).textContent;e.value=e.type=='email'||/メール/.test(l)?'test@example.com':/電話/.test(l)?'09012345678':/フリガナ|カナ/.test(l)?'テスト タロウ':/お名前/.test(l)?'テスト 太郎':(e.inputMode=='numeric'||e.inputMode=='decimal'||/数字のみ|万円|歳|社数/.test(l))?(e.name=='q54'?'500':e.name=='q53'?'600':'30'):'テスト';['input','change','blur'].forEach(n=>e.dispatchEvent(new Event(n,{bubbles:true})))}});const z=document.querySelector('[name=q23_none]');if(z&&s.contains(z)&&!z.checked)z.click();return s.getAttribute('data-s')+'|'+s.innerText.replace(/\\s+/g,'').slice(0,80)+'|'+s.offsetHeight}"""
def run(b,w,L):
  c=P.ctx(b,w,L);S=[];er=[]
  def h(r):
    if r.request.method=='POST':S.append(r.request.post_data or '');r.fulfill(body='{"ok":true}',content_type='application/json',headers={'access-control-allow-origin':'*'})
    else:r.fallback()
  c.route(lambda x:'script.google' in x,h);g=c.new_page();g.on('pageerror',lambda x:er.append(str(x)[:90]));g.on('dialog',lambda d:d.accept());P.go(g,P.U+'#wgdry');g.wait_for_timeout(6000);o=[]
  lite=g.evaluate('window.__wgLitePage||0')
  g.evaluate("document.querySelectorAll('#wgcs-form *').forEach(e=>{if(e.scrollHeight>e.clientHeight+20&&/auto|scroll/.test(getComputedStyle(e).overflowY)){e.scrollTop=e.scrollHeight;e.dispatchEvent(new Event('scroll'))}})");g.wait_for_timeout(700)
  for i in range(14):
    o.append(g.evaluate(FILL));g.wait_for_timeout(300);o.append(g.evaluate(FILL).split('|')[2]);
    g.evaluate("[...document.querySelectorAll('#wgcs-form .next')].pop().click()");g.wait_for_timeout(900)
    o.append(g.evaluate("[...document.querySelectorAll('#wgcs-form .err,#wgcs-form .er')].filter(x=>x.offsetHeight).map(x=>x.textContent).join('/')+[...document.querySelectorAll('#wgcs-form .ng')].map(x=>'['+x.getAttribute('data-q')+' '+x.textContent.slice(0,50)+' '+[...x.querySelectorAll('input,select,textarea')].map(e=>e.name+':'+e.type+'='+e.value).slice(0,3)+']').join('')"))
    if S:break
  g.wait_for_timeout(800);d=g.evaluate("(()=>{const d=document.getElementById('wgcs-done');return [!!d&&!d.hidden,d&&d.offsetHeight]})()");c.close()
  return lite,o,[re.sub(r'"elapsed":\d+','',x) for x in S],d,er
def main(es):
  from playwright.sync_api import sync_playwright
  with sync_playwright() as p:
    for e in es:
      b=getattr(p,e).launch()
      for w in(390,1280):
        for q in range(3):
          A,B=run(b,w,0),run(b,w,1)
          if A[1:]==B[1:] and len(A[2])==1 and B[0]==1:break
        d=[(x[:160],y[:160]) for x,y in zip(A[1],B[1]) if x!=y][:3]
        P.ok(A[1:]==B[1:] and len(A[2])==1 and A[3][0] and not A[4] and B[0]==1,f'アンケートを最後まで {e} {w} 保存方式={B[0]} ステップ {len(A[1])//3}/{len(B[1])//3} 送信 {len(A[2])}/{len(B[2])} 完了 {A[3]}/{B[3]} 違い {d} エラー {A[4]}{B[4]}')
      b.close()
