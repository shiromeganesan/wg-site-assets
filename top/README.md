# top（トップページの整形済みを保存して表示する）
- https://whiteglasses.co.jp/ の head の script#wg-toplite（wgcs-top より前）が lite-top.js を読む。保存時と文章・リンク・画像が違う間は、自動で今までの方式で表示する
- top.yml が30分ごとと site-font.js・top/** の更新時に、変わったときだけ保存し直す。Mac・Linux の Chromium・WebKit で検査し、全部通ったら差し替える。結果は top/log/
- 整形だけでなく、トップを組み立てるスクリプト（wg-newtop・wg-topdata・wg-topmz・wgcs-top・wg-jbr など）も動かさない。その中にある動き（メニューの＋、ヘッダーの縮小、画面下の固定ボタンの出し入れ）は head.js に写してある。元を直したら head.js も直す
- 新しくトップの head に足したスクリプトは、id が head.js の OFF に無ければ、差し替えたあとの本文に対して普通に動く
- theme.css は、テーマCSS（7.3MB）と色のCSS（0.9MB）から、トップで使う指定だけを残したもの。ブロックを足して見た目の検査がNGになったら作り直す
- lite-top.js・b/top-* は自動で作られるので、手で直さない
