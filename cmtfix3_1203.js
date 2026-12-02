(function(d){var c=d.querySelector('#mz-cmt-marketer-generalist');if(!c)return 'nocmt';
var p=[].slice.call(c.querySelectorAll('p')).find(function(x){return x.textContent.indexOf('2つの移動')>=0||x.getAttribute('data-cmt3')});if(!p)return 'nop';
c.querySelectorAll('p[data-cmt3x]').forEach(function(x){x.remove()});
var T=['「事業会社に行きたい」というご相談は、支援会社で働く方から多くいただきます。ただ、SNSだけ、リスティング広告の運用だけと、一部分を深く担ってきた方は、事業会社に転職してもその一部分を任されることが多くなります。支援会社で不動産業界ばかり担当してきた方なら、不動産会社のマーケターのほうが経験を生かせます。獲得の案件ばかりだった方が認知の施策を中心に担う、不動産業界を見てきた方がECのプラットフォームを運用する、といった転職は遠い道です。まずは自分がどこへ進めるのかを見える化し、何が足りないのかから逆算してキャリアを計画します。',
'第二新卒くらいまでなら、ポテンシャルで仕事を任せてくれる会社もあります。新興のベンチャーやインターネットサービスの会社は機会が回ってきやすい一方、ナショナルクライアントと呼ばれる大手の企業では、ポテンシャルで入って社内で育っていく道は限られることが多くあります。どんなタイプの事業会社を選ぶかも、戦略のうちです。',
'支援会社から事業会社への転職では、クライアントワークから自社の仕事へと立場が変わり、任される範囲も変わります。転職してみて合わず、支援会社に戻りたくなる方も一定数います。計画を立てずに選ぶと、短期離職という経歴が残ってしまうこともあるので、私たちと一緒に整理しながら進めていきましょう。'];
p.textContent=T[0];p.setAttribute('data-cmt3','1');
var last=p;for(var i=1;i<T.length;i++){var n=p.cloneNode(false);n.removeAttribute('data-cmt3');n.setAttribute('data-cmt3x','1');n.textContent=T[i];n.style.paddingTop='0';last.after(n);last=n;}
return 'ok '+c.querySelectorAll('p').length;})
