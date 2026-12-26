# bake（整形済みの記事を保存して、計算なし・ちらつきなしで表示する）
対象：slugs.json。.github/workflows/bake.yml が夜中に1日1回（nightly.yml から順番に起動。急ぐときは手動）、変わった記事だけを保存し直す。検査（verify.py）に全部通ったときだけ b/ と lite.js を差し替え、落ちたら今までの方式（mz.js）に戻す。結果は log/<slug>.txt。
- 記事の head の script#wg-mzjs が lite.js を読む。文章・リンクが保存時と違う間は、自動で mz.js の方式で表示する
- mz.js はこれまでどおり直してよい（機能の部分は extract.py が抜き出す。目印のコメントを消すと失敗し、今までの方式に戻る）
- b/・lite.js は自動で作られるので、手で直さない
- 失敗の理由も log/ に残る。同じ内容では作り直さない（b/manifest.json の ng を消すとやり直す）
- 検査は記事ごとに並列、差し替えは最後に merge.py が1回でまとめて行う（1コミット）
