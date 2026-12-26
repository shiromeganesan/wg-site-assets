# site-font.js を push する前の点検（2026-12-14 決定）

- 共通スクリプトは全ページに効く。新しい処理は、対象ページを location.pathname で明示して限定する（既定は「効かせない」）
- push 前に必ず `node tools/regress.js <対象ページ,カンマ区切り>` を実行する
  - 公開中の site-font.js と手元の site-font.js で21ページ×PC・スマホを開き比べる
  - 対象外のページで高さ・表示画像数・セクションの高さが変わったら NG（終了コード1）。横はみ出しと表示画像数の変化は対象ページでも NG
  - 全ページに効かせる変更は '*' を渡し、出力の変化を目で確認する
- 2026-12-14 の /about/ 金メダル事故（トップ向けの星の処理が /about/ に効き、隠れていた画像が出た）は、この点検で「表示画像 0→1」として検出できる

- 表示後のがたつき：`node tools/jumpcheck.js site-font.js` で、画面が見えてから5秒の間に要素の幅・位置が動いた数を測る（0件であること）。幅や余白を変える処理は、画面を出す前（DOMContentLoaded）に走らせる（2026-12-14、/voice/ の箱がリロード時に広がって見えた件）
- パンくず（#wg-bc）が隠れていないか、ボタンの文字の大きさが変わっていないかも確認する（2026-12-14）

## チラつき禁止（2026-12-20 白メガネ社長「チラつきは禁止」）
- push 前に必ず `node tools/linecheck.js <対象ページ> --local` を実行し「OK: チラつき0件」を確認する。全ページに効く変更は引数なし（全20ページ×PC・スマホ）
  - 画面が見えてから9秒間、画面内の文章の行の切れ目・位置・大きさを毎フレーム記録し、1回でも変わったら NG
  - --local は手元の site-font.js・jbr/*.js・forms/*.js を差し込んで確かめる
- 表示後に文字・改行・余白を変える処理を setTimeout（300ms・1.5秒・2.5秒後など）で動かさない。DOMContentLoaded で1回 → MutationObserver → requestAnimationFrame（同じフレームで描画前に反映）→ 12秒で disconnect の形にする
- 改行の位置（文節の区切りなど）は、表示後のscriptで組み替えず、配信元の本文（entform.js など）に最初から入れる
- 2026-12-20 の対処：pc orphan・pc width unify・biz fill を上の形に変更、ページhead の wg-orph（1.5秒後・2.5秒後）と wg-phr2 の wj／dot（load+0.6秒・2秒後）を site-font が描画前に先回りして実行（orph early 1220／phr pre 1220）、jbr/*.js の wg-rw（1.8秒後）を同じ形に、Shippori Mincho の読み込み途中で表示が始まる競合を font hold 1220（フォント読み込み完了まで最大1.8秒、表示を待つ）で解消

## リンクの点検（2026-12-26 白メガネ社長「再発を防ぐ方法を考えて実装」）
- 記事や注記にリンクを足したとき、mz.css・mz.js・site-font.js を変えたときは、`python3 tools/linkcheck.py --local <ページの一部>`（公開後は --local なし）で「OK: リンクのミス0件」を確認する
- 見るもの：リンク内の一部の文字だけ色が違う／かっこの片方だけがリンクに入っている／文字のない空のリンク
- 毎朝6:10に .github/workflows/link-check.yml が全ページを点検する。NGならGitHubからメールが届く
- 注意：`p.mz-note *:not(a){color:…}` のように「リンク以外のすべて」に色を当てると、リンクの中の mz-k・.wgob まで染まる。リンクの中は color:inherit にする
