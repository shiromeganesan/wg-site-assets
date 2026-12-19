(function(){
const fr=[...document.querySelectorAll('iframe')].find(f=>{try{return f.contentDocument.querySelector('article.wgmz')}catch(e){return false}});
const d=fr.contentDocument,A=d.querySelector('article.wgmz');const T=e=>e.textContent.replace(/[\u2060\u200b]/g,'');const log=[];
if(A.querySelector('#mz1b'))return 'already';
const bar=(l,p)=>'<li><p class="ig-bl"><span>'+l+'</span><b>'+p+'%</b></p><div class="ig-bt"><span style="width:'+(p*5)+'%"></span></div></li>';
const H='<h2 id="mz1b">未経験から応募できるデジタルマーケティングの求人は、どれくらい？</h2>'
+'<h3>未経験から応募できる求人は8.0%</h3>'
+'<p>ホワイトグラッシーズが紹介できるマーケティング職・広報職の求人のうち、文面に「未経験歓迎」「業界未経験可」「ポテンシャル採用」などの記載があるものは8.0%でした（2026年12月6日時点）。未経験から転職する道はありますが、応募できる求人は限られていて、採用の中心は経験者です。</p>'
+'<p>職種ごとに見ると、割合がもっとも高いのはアカウントプランナー・広告営業の16.7%で、販促・プロモーション（12.2%）、マーケティングコンサルタント（9.7%）が続きます。広告運用は7.4%です。12職種すべての割合と必須条件の目安は、<a href="/magazine/digital-marketing-jobs/#mz7">マーケティングの職種一覧</a>の表で比べられます。</p>'
+'<div class="ig" data-ig="ig-cc-mk"><p class="ig-h">職種ごとの、未経験から応募できる求人の割合</p><ul class="ig-bars">'
+bar('アカウントプランナー・広告営業',16.7)+bar('販促・プロモーション',12.2)+bar('マーケティングコンサルタント',9.7)+bar('求人全体',8.0)+bar('広告運用',7.4)
+'</ul><p class="ig-cap">当社が紹介できるマーケティング職・広報職の求人のうち、2026年12月6日時点で募集中のもの。文面に「未経験歓迎」「業界未経験可」「ポテンシャル採用」などの記載がある求人の割合。バーは20%を右端として描いています。</p></div>'
+'<p>求人票に「未経験可」と書かれた割合と、未経験から入社が決まった人の職種は、別のデータです。冒頭で紹介したとおり、当社の支援で未経験から入社が決まった方は、広告運用・マーケティングコンサルタントなどが約7割でした。</p>'
+'<h3>「未経験」は2つに分けて考える</h3>'
+'<p>同じ「未経験」でも、次の2つでは入り口が変わります。</p>'
+'<ul><li><b>業界も職種も未経験</b>：販売、接客、広告以外の営業などから、初めてマーケティングの仕事に就く人です。この記事で紹介する、支援会社のアカウントプランナーと広告運用コンサルタントが主な入り口です。</li>'
+'<li><b>マーケティングの経験はあるが、デジタルは未経験</b>：販促、宣伝、マス広告、商品企画などを担当してきた人です。マーケティング職の求人では、必須条件を確認できた求人の64.4%が、デジタル広告、SNS、SEO、データ分析、MA・CRMツールなど、デジタルマーケティングの施策やツールの経験を条件にしていました（2026年12月6日時点）。デジタルの経験を条件にしていない求人を選ぶか、今の職場でデジタルの施策に関わってから応募するかを決めておくと、応募先を絞りやすくなります。</li></ul>'
+'<p>上の8.0%は求人の文面の言葉で数えているため、どちらの人を想定した募集かまでは分けていません。</p>'
+'<h3>求人票で確かめる3つのところ</h3>'
+'<ol><li><b>「未経験」の範囲</b>：「業界未経験可」は、業界は問わなくても、営業や接客などの職種の経験を求めていることがあります。「職種未経験可」「ポテンシャル採用」と書き分けているかを、必須条件とあわせて読みます。</li>'
+'<li><b>必須条件と歓迎条件</b>：「未経験可」とあっても、必須条件にExcelの関数や法人営業の経験など、別の条件が入っていることがあります。歓迎条件は、満たしていなくても応募できる条件です。</li>'
+'<li><b>仕事の向き</b>：自社のマーケティングを担うのか、クライアントのマーケティングを支えるのかを、業務内容で確かめます。未経験から入社が決まった方の転職先は、ほとんどが支援会社でした。</li></ol>'
+'<p>今の経験のどこが選考の材料になるかは、この後の「<a href="#mz-persona">未経験からマーケティング業界を目指す人の、2つのタイプ</a>」と「<a href="#mz6">選考では、経験の代わりに何を伝えるか</a>」で紹介します。</p>';
A.querySelector('#mz2').insertAdjacentHTML('beforebegin',H);log.push('sec');
// toc
const li=A.querySelector('.mz-toc a[href="#mz1"]').parentElement;li.insertAdjacentHTML('afterend','<li><a href="#mz1b">未経験から応募できるデジタルマーケティングの求人は、どれくらい？</a></li>');log.push('toc');
// age li
const age=[...A.querySelectorAll('li')].find(p=>T(p).includes('32歳くらいまで'));
if(age){age.innerHTML=age.innerHTML.replace(/32歳くらいまでなら十分にチャンスがあります。/,'30代に入ってから業界も職種も未経験で目指す場合は、チャンスはゼロではないものの、かなり厳しい道になります。');log.push('age:'+!T(age).includes('32歳'))}
// faq
const A1='できます。ただし、ホワイトグラッシーズが紹介できるマーケティング職の求人で、未経験から応募できるものは8.0%で、採用の中心は経験者です（2026年12月6日時点）。当社の支援で入社が決まった方の中にも、広告・マーケティングの実務が未経験だった方が多くいます。転職先のほとんどは支援会社で、広告運用・マーケティングコンサルタントやアカウントプランナーが主な入り口です。';
const A2='入社が決まった方の年齢の中央値は27歳で、約7割が27歳以下でした。30代で決まった方もいますが、30代から業界も職種も未経験で目指すのは、チャンスはゼロではないものの、かなり厳しい道です（白メガネ野崎の実感）。年齢が上がるほど、数字を扱った経験などを具体的に語れるかが問われます。年齢は当社の実績から見た目安です。法律上、企業は原則として年齢を理由に応募を制限できず、選考は経験やスキルで判断されます。';
const Q3='マーケティングの経験はありますが、デジタルマーケティングは未経験です。業界未経験の人と違いはありますか？';
const A3='違います。マーケティングの経験がある人は、課題の整理や施策の企画など、すでに話せる材料を持っています。一方で、マーケティング職の求人の64.4%が必須条件にデジタルの施策やツールの経験を書いていました（必須条件を確認できた求人の割合、2026年12月6日時点）。デジタルの経験を条件にしていない求人を選ぶか、今の職場でデジタルの施策に関わってから応募するかで、進め方が変わります。';
const fq=A.querySelector('div.mz-faq');const ps=[...fq.querySelectorAll(':scope>p')];
const setA=(p,a)=>{const b=p.querySelector('b').outerHTML;p.innerHTML=b+'<br>A. '+a};
setA(ps.find(p=>T(p).includes('未経験でもデジタルマーケティング業界に転職できますか')),A1);
setA(ps.find(p=>T(p).includes('何歳まで')),A2);
ps.find(p=>T(p).includes('何歳まで')).insertAdjacentHTML('afterend','<p><b>Q. '+Q3+'</b><br>A. '+A3+'</p>');log.push('faq');
// cta
const cta=[...A.querySelectorAll('.mz-cta p')].find(p=>T(p).includes('ご相談もお受けしています'));
cta.textContent='ホワイトグラッシーズのメンバーは、全員が広告・マーケティング・SaaS業界の実務経験者で、未経験からの転職も数多く支援してきました。未経験の方のご相談もお受けし、未経験から受け入れている企業の求人もご紹介しています。どの職種が向いているか、今の経験をどう伝えるか、求人票の「未経験可」がどこまでを指しているかを、キャリア設計面談で一緒に整理します。';log.push('cta');
// upd
A.querySelector('.mz-upd').textContent='更新：2026/12/19';
// jsonld
const s=d.querySelector('script[type="application/ld+json"]');const j=JSON.parse(s.textContent);
const walk=o=>{if(Array.isArray(o))o.forEach(walk);else if(o&&typeof o=='object'){if(o.dateModified)o.dateModified='2026-12-19';if(o['@type']=='FAQPage'){const m=o.mainEntity;const f=n=>m.find(x=>x.name.includes(n));f('未経験でもデジタルマーケティング業界に転職できますか').acceptedAnswer.text=A1;f('何歳まで').acceptedAnswer.text=A2;const i=m.indexOf(f('何歳まで'));m.splice(i+1,0,{"@type":"Question","name":Q3,"acceptedAnswer":{"@type":"Answer","text":A3}});log.push('ldfaq:'+m.length)}Object.values(o).forEach(walk)}};walk(j);s.textContent=JSON.stringify(j);
// read time
const chars=T(A).replace(/\s/g,'').length;
return log.join(',')+' chars:'+chars;
})()
