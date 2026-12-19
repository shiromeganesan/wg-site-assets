(function(){
const fr=[...document.querySelectorAll('iframe')].find(f=>{try{return f.contentDocument.querySelector('article.wgmz')}catch(e){return false}});
const d=fr.contentDocument,A=d.querySelector('article.wgmz');if(A.querySelector('#mz7b'))return 'already';
const H='<h3 id="mz7b">30代から、業界も職種も未経験で目指す方へ</h3>'
+'<p>30代から業界も職種も未経験でデジタルマーケティングの仕事を目指すのは、正直に言って、かなり厳しい道です。未経験の方を採る会社の多くは、20代を育てる前提で採用しています。ホワイトグラッシーズにご相談いただいても、ご紹介できる求人が見つからないことが少なくありません（年齢は当社の実績と実感から見た目安です）。</p>'
+'<p>一方で、30代で未経験から入社が決まった方もいます。決め手になったのは、仕事ではなくても、デジタルの世界で自分の手で成果を出した経験でした。</p>'
+'<ul><li>個人のInstagramやTikTokのアカウントを、数十万人のフォロワーまで伸ばした</li><li>テーマを決めてYouTubeチャンネルを開設し、企業からの案件として仕事につながった</li></ul>'
+'<p>20代の採用では「これから育つか」が見られますが、30代では「入ってすぐに何ができるか」が問われます。こうした経験は、入社後すぐに戦力に近い仕事ができる根拠になります。当てはまる経験がある方は、ぜひご相談ください。</p>'
+'<p>当てはまらない場合は、無理に業界を変えず、いまの職種で強みを伸ばす道も、キャリアとして十分に価値のある選択です。</p>';
A.querySelector('#mz8').insertAdjacentHTML('beforebegin',H);
return 'ok prev:'+A.querySelector('#mz7b').previousElementSibling.tagName+'.'+A.querySelector('#mz7b').previousElementSibling.className;
})()
