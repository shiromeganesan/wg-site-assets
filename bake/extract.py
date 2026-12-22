# mz.js から「機能」だけを抜き出して func.js を作る
import re,os
from common import *
os.chdir(HERE)
s=open(os.path.join(ROOT,'mz.js'),encoding='utf-8').read();L=s.split('\n')
def blk(n):
  i=next(k for k,l in enumerate(L) if f'---- {n} ----' in l);j=i+1
  while j<len(L) and not (L[j].startswith('/* ----') or L[j].startswith('/* read depth')):j+=1
  return '\n'.join(L[i:j])
def sec(a,b):
  i=s.index(a);return s[i:s.index(b,i+5)]
def rep(t,a,b):
  assert t.count(a)==1,(a[:60],t.count(a));return t.replace(a,b)
share=rep(blk('wg-share'),'setTimeout(lk,300)','setTimeout(lk,0)')
like=blk('wg-like')
like=rep(like,"if(cv!==null&&!isNaN(Number(cv)))show(Number(cv));else show()","if(cv===null&&window.__wgBake&&__wgBake.n!=null)cv=String(__wgBake.n);if(cv!==null&&!isNaN(Number(cv)))show(Number(cv));else show()")
like=rep(like,"var v=Number(j.n)||0;keep(v);show(v)}","var v=Number(j.n)||0;keep(v);if(got)cur=v;else show(v)}")
rk=rep(rep(blk('wg-railrank'),'else{ol.classList.add("wg-rkwait");setTimeout(show,1500)}','else show()'),'DE.classList.add("wg-rkc");','')
mid=sec(';/*cta lead 1215*/','/*ig icons 1207*/')
F=[blk('wg-ep-hash'),share,like,blk('wg-view'),blk('wg-mzbar'),rk,mid,sec('/* read depth 1202 */','/* h1 stable'),sec('/* aio tools 1219 */','/* wg-railcc'),s[s.index('/* wg-railcc'):s.index(';/*ctalink flow 1221*/')]]
open('func.js','w').write('\n'.join(F));print('func',len('\n'.join(F))//1024,'KB / mz.js',len(s)//1024,'KB')
