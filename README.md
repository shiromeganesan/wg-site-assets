# wg-site-assets

株式会社ホワイトグラッシーズのWebサイト（https://whiteglasses.co.jp/）で共通して読み込む、表示用のスクリプトとスタイルの置き場所です。

- `mz.js`：キャリアマガジン「キャリアの解像度」（/magazine/）の記事ページで使う共通スクリプト

jsDelivr 経由で配信しています：`https://cdn.jsdelivr.net/gh/shiromeganesan/wg-site-assets@main/mz.js`

個人情報・社内データ・認証情報は置きません。

## mz.css（2026-12-01追加）
- キャリアマガジン記事の見た目（書体・右カラム・ボタンなど）をまとめたCSS。各記事の本文内にあった style を1つにまとめたもの。
- 配信は GitHub Pages（https://shiromeganesan.github.io/wg-site-assets/mz.css、ブラウザの保存は10分）。記事側は本文の `<style id="mz-css">@import url(...)</style>` で読み込む。
- 直すときはこのファイルを編集して Commit するだけ（10分ほどで全記事に反映）。

## メンバー欄（cofix、2026-12-01追加）
- 「コンサルタントの視点」（.mz-cmt）・支援エピソード（.mz-ep）・「知見を寄せたメンバー」（#mz-contrib）の行を grid（.mz-corow／.mz-coinfo）にし、出身企業を p.mz-co に分けたときの見た目。mz.css の末尾 /* cofix */。
- 記事側のHTMLの組み替えは、ペライチ管理画面の localStorage wgCoFix（新しい記事は wgMzFinish の最後の wgCoFixRun で自動）。
