// 2026-12-20 右カラムの一番上に「年収セルフチェック」バナー（a#mz-salchk）を入れる。リンク先は marketer-salary のツール（#mz-tool）
// 対象：マガジン一覧の aside.mz-side、記事の aside.mz-rail（PC 1200px以上で表示）。職種図鑑の箱（.mz-zk の最初）の直前
// 使い方：f=(0,eval)(await (await fetch('https://raw.githubusercontent.com/shiromeganesan/wg-site-assets/main/salchk_1220.js?'+Date.now())).text()); f(document)
(function(){
var CSS='html body aside a#mz-salchk{display:block!important;text-decoration:none!important;background:#eaf2fb!important;border:1px solid #c9dcef!important;border-top:4px solid #063067!important;padding:16px 18px!important;margin:0 0 20px!important;color:#063067!important;box-sizing:border-box!important;transition:background .2s}'
+'html body aside a#mz-salchk:hover{background:#dfeaf7!important}'
+'html body aside a#mz-salchk span{display:block!important;font-family:"Noto Sans JP",sans-serif!important;word-break:normal!important;text-wrap:wrap!important}'
+'html body aside a#mz-salchk .k{display:inline-block!important;font-size:11px!important;font-weight:700!important;letter-spacing:.1em!important;line-height:1.6!important;background:#063067!important;color:#fff!important;padding:2px 8px!important;margin:0 0 10px!important}'
+'html body aside a#mz-salchk .t{font-family:"Shippori Mincho B1",serif!important;font-size:19px!important;font-weight:700!important;line-height:1.5!important;color:#063067!important}'
+'html body aside a#mz-salchk .s{font-size:12.5px!important;font-weight:400!important;line-height:1.7!important;color:#3a4656!important;margin:6px 0 0!important}'
+'html body aside a#mz-salchk .b{margin:12px 0 0!important;background:#063067!important;color:#fff!important;font-size:14px!important;font-weight:700!important;text-align:center!important;padding:10px 8px!important;letter-spacing:.04em!important;line-height:1.5!important}';
var H='<a id="mz-salchk" data-pr="sal" href="https://whiteglasses.co.jp/magazine/marketer-salary/#mz-tool"><style id="mz-salchk-css">'+CSS+'</style><span class="k">年収セルフチェック</span><span class="t">あなたの年収、<br>相場と比べると？</span><span class="s">年齢と職種を選ぶだけで、マーケターの年収の目安が分かります。</span><span class="b">約10秒でチェックする →</span></a>';
return function(d){
var a=d.querySelector('aside.mz-rail')||d.querySelector('aside.mz-side');if(!a)return 'noaside';
if(a.querySelector('#mz-salchk'))return 'has';
var z=a.querySelector('.mz-zk');if(!z)return 'nozk';
z.insertAdjacentHTML('beforebegin',H);return 'add '+(a.classList.contains('mz-rail')?'rail':'side');
};})()
