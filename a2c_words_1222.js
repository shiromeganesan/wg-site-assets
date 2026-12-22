(function(d){
const F='コンサルティングファーム';
if(d.querySelector('#mz-pay').textContent.includes(F))return 'already';
const P=[
['平均年収はコンサルのほうが高い水準です。ただ','平均年収は'+F+'のほうが高い水準です。ただ',1],
['コンサルにはさまざまな種類が',F+'にはさまざまな種類が',1],
['中央値はコンサルが1,021万円','中央値は'+F+'が1,021万円',2],
['この記事では「広告代理店」を、広告の企画や運用でクライアントを支援する会社の意味で使います。','この記事では、広告の企画や運用でクライアントを支援する会社（広告代理店）を「広告会社」と書きます。',1],
['まとめて「支援会社」と呼んでいます。','まとめて「支援会社」と呼んでいます。'+F+'も広告会社も、支援会社のひとつです。',1],
['戦略から入る広告代理店もあれば','戦略から入る広告会社もあれば',1],
['コンサルには、人事',F+'には、人事',1],
['広告代理店の経験とのつながり','広告会社の経験とのつながり',1],
['平均年収はコンサルが上。','平均年収は'+F+'が上。',2],
['コンサルと広告会社（PR',F+'と広告会社（PR',1],
['どちらで比べても、コンサルの','どちらで比べても、'+F+'の',1],
['ただ、コンサルならどこでも','ただ、'+F+'ならどこでも',1],
['コンサル10社のうち',F+'10社のうち',1],
['コンサルの年収は、下がる',F+'の年収は、下がる',1],
['上場しているコンサルの中','上場している'+F+'の中',1],
['コンサルを考える理由が',F+'への転職を考える理由が',1],
['統合提案ができる支援会社が候補','統合提案ができる広告会社が候補',1],
['戦略コンサルを受けると','戦略系の'+F+'を受けると',1],
['「なぜ支援会社ではだめなのか」','「なぜ広告会社ではだめなのか」',1],
['コンサルの内定と現職',F+'の内定と現職',1],
['コンサルへ転職するより',F+'へ転職するより',1],
['年収にひかれてコンサルへ','年収にひかれて'+F+'へ',1],
['広告代理店にいた人なら','広告会社にいた人なら',1],
['「なぜ広告代理店ではだめなのか」','「なぜ広告会社ではだめなのか」',1],
['コンサルでしか担えない',F+'でしか担えない',1],
['戦略から入る広告代理店や、施策まで担うコンサルも','戦略から入る広告会社や、施策まで担う'+F+'も',1],
['680万円で、コンサルのほうが','680万円で、'+F+'のほうが',1],
['コンサルを経て',F+'を経て',1],
['コンサル（シンクタンクを含む）は',F+'（シンクタンクを含む）は',1],
['会社で、コンサルは野村','会社で、'+F+'は野村',1],
['非上場の大手コンサルは','非上場の大手'+F+'は',1],
['コンサルか、支援会社か、事業会社か',F+'か、広告会社か、事業会社か',1]];
const art=d.querySelector('#mz-eye').parentNode,w=d.createTreeWalker(art,4),N=[];let n;while(n=w.nextNode())if(!/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName))N.push(n);
const log=[];
for(const [a,b,c] of P){let k=0;for(const x of N)if(x.nodeValue.includes(a)){x.nodeValue=x.nodeValue.replace(a,()=>b);k++}if(k!==c)log.push(a.slice(0,14)+':'+k)}
[...art.querySelectorAll('.mz-tw th')].forEach(t=>{if(t.textContent==='広告代理店')t.textContent='広告会社';if(t.textContent==='コンサル')t.textContent=F});
const ld=d.querySelector('script#wgmz-ld');let k=0;for(const i of [2,25,26,27])if(ld.textContent.includes(P[i][0])){ld.textContent=ld.textContent.replace(P[i][0],()=>P[i][1]);k++}JSON.parse(ld.textContent);if(k!==4)log.push('ld:'+k);
const im=d.querySelectorAll('figure.mz-illu img');if(im.length!==1)log.push('img:'+im.length);else{im[0].src='https://cdn.peraichi.com/userData/6127196d-7288-470c-85bf-4ab80a000af9/img/7df906a1-af77-4034-a1a0-5284ee2fc071/illu_agency-to-consulting_v3.jpg';im[0].alt='オフィスの窓際のカウンターで、ノートPCに向かい、あごに手を当てて考えるスーツ姿の男性のイラスト'}
return log.length?log.join(' / '):'ok';
})
