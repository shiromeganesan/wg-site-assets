# list（マガジン一覧の整形済みを保存して表示する）
- 一覧（/magazine/）の head の script#wg-listlite（wg-kin より前）が lite-list.js を読む。保存時と文章・リンクが違う間は、自動で今までの方式で表示する
- list.yml が30分ごとと site-font.js・rail.*・list/** の更新時に、変わったときだけ保存し直す。Mac（iPhone・Macの書体）とLinuxの Chromium・WebKit で検査（ちらつき・機能・見た目・速さ）し、全部通ったら差し替える
- 結果は list/log/。同じ内容では作り直さない（list/state.json の ng を消すとやり直す）
- theme.css はテーマCSS（7.3MB）から一覧で使う指定だけを残したもの。ほかのブロックを一覧に足して見た目の検査がNGになったら作り直す
- lite-list.js・b/list-* は自動で作られるので、手で直さない
