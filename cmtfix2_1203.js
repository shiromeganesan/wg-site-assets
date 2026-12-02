(function(d){var c=d.querySelector('#mz-cmt-marketer-generalist');if(!c)return 'nocmt';
var p=[].slice.call(c.querySelectorAll('p')).find(function(x){return x.textContent.indexOf('2つの移動')>=0});if(!p)return 'nop';
p.innerHTML='「事業会社のマーケターになりたい」というご相談には、2つの移動が混ざっていることが多くあります。1つは働く場所（支援会社から事業会社へ）、もう1つは職種（営業や広告運用など、ほかの仕事からマーケターへ）です。両方を一度に変えようとすると、応募できる求人は一気に少なくなります。先に職種を変えるか、先に会社を変えるか。順番を決めてから動くことをおすすめしています。';
return 'ok';})
