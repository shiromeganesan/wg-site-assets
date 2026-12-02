(function(doc){
var a=doc.querySelector('article.wgmz');if(!a)return 'noart';
if(a.querySelector('#mz-scope-ih'))return 'already';
var HUB='https://whiteglasses.co.jp/magazine/digital-marketing-jobs/',log=[];
// 1) scope box after the "この記事は、広告・マーケティング" paragraph
var ps=[].slice.call(a.querySelectorAll('p')),anchor=ps.find(function(p){return p.textContent.indexOf('この記事は、広告・マーケティング・インターネットサービス業界に特化し')===0});
var box=doc.createElement('div');box.className='mz-box';box.id='mz-scope-ih';
box.innerHTML='<p class="mz-boxt">この記事の範囲</p><p>この記事は、事業会社のマーケティング職をまとめて見る記事です。担当する手段や領域を絞らずに全般を任される「マーケター（全般）」の求人に加えて、ブランドマネージャー、販促・プロモーション、CRM・MA、グロースなど、専門を決めて募集するポジションも含めて集計しています。職種ごとの違いは、<a href="'+HUB+'">マーケティングの職種一覧</a>で比べています。</p>';
if(anchor){anchor.parentElement.insertBefore(box,anchor.nextSibling);log.push('box');}
// 2) new section before h2#mz2
var h2=a.querySelector('h2#mz2');
if(h2){
 var R=[['マーケター（全般）',57.0,1],['データアナリスト・リサーチ',7.8],['SNSマーケティング',7.6],['SEO・コンテンツマーケティング',7.4],['販促・プロモーション・宣伝',7.3],['グロース・プロダクトマーケティング',6.2],['CRM・MA',5.3],['ブランドマネージャー',1.4]];
 var rows=R.map(function(r){var w=(r[1]/57.0).toFixed(3),s=r[2]?'s1':'s0';return '<div class="mz-hbr"><div class="mz-hbl">'+r[0]+'</div><div class="mz-hbbs"><div class="mz-hbrow"><span class="mz-hbb '+s+'" style="width:calc((100% - 64px)*'+w+')"></span><span class="mz-hbv '+s+'">'+r[1].toFixed(1)+'%</span></div></div></div>';}).join('');
 var html='<h2 id="mz1b" data-wgo="1"><span class="mz-hb">事業会社のマーケティング職の内訳：<wbr>約6割は「マーケター（全般）」</span></h2>'+
 '<p data-wgo="1">事業会社のマーケティング職の求人を、マーケティングの職種一覧と同じ分け方（求人の職種名）で分けると、担当を絞らずに全般を任される「マーケター（全般）」が約6割を占めます。残りの約4割は、データ分析、SNS、SEO・コンテンツマーケティング、販促、グロース、CRM、ブランドなど、専門を決めた募集です。</p>'+
 '<figure class="mz-hbar" id="mz-hb-inhouse-generalist" data-n="1"><p class="mz-hbt">事業会社のマーケティング職の、職種名による内訳（求人の割合）</p>'+rows+
 '<figcaption class="mz-hbc">ホワイトグラッシーズ編集部集計（2026年11月時点で募集中の求人）。<a href="'+HUB+'">マーケティングの職種一覧</a>と同じ集計のうち、事業会社の求人で、事業会社に多い職種とどちらにもある職種に当たるものの内訳です。広告運用など支援会社に多い職種は含めていないため、この記事のほかの図とは母数が異なります</figcaption></figure>'+
 '<p data-wgo="1">マーケター（全般）の求人では、広告、SEO、SNS、CRMなどの手段を組み合わせ、集客から売上までを一人や少人数で任されることが多くあります。専門の職種に進むか、全般を担いながら責任者を目指すかは、どちらが上ということではなく、どんな仕事で強みを出したいかで選ぶものです。専門の職種の仕事内容は、<a href="https://whiteglasses.co.jp/magazine/brand-manager/">ブランドマネージャー</a>、<a href="https://whiteglasses.co.jp/magazine/sales-promotion/">販促・プロモーション・宣伝</a>、<a href="https://whiteglasses.co.jp/magazine/crm-ma/">CRM・MA</a>、<a href="https://whiteglasses.co.jp/magazine/growth-marketing/">グロースマーケティング</a>の記事でまとめています。</p>';
 h2.insertAdjacentHTML('beforebegin',html);log.push('sec');
 var toc=a.querySelector('nav.mz-toc ol, .mz-toc ol');var l2=toc&&toc.querySelector('a[href="#mz2"]');
 if(l2){var li=doc.createElement('li');li.innerHTML='<a href="#mz1b">事業会社のマーケティング職の内訳：約6割は「マーケター（全般）」</a>';l2.parentElement.parentElement.insertBefore(li,l2.parentElement);log.push('toc');}
}
// 3) date
var up=a.querySelector('.mz-upd');if(up){up.textContent='更新：2026/12/02';}
[].slice.call(doc.querySelectorAll('script[type="application/ld+json"]')).forEach(function(s){var o=s.textContent,v=o.replace(/"dateModified":"[^"]*"/,'"dateModified":"2026-12-02"');if(v!==o)s.textContent=v;});
return log.join(' ');
})
