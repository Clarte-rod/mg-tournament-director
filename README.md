# MG Tournament Director

MG Tournament Directorは、ポーカートーナメントの準備と当日の運営を支援するデスクトップアプリです。

[使い方ガイドを開く](https://clarte-rod.github.io/mg-tournament-director/)

大会作成、タイマー操作、エントリー受付を実際の画面で確認できます。ほかの機能はガイドの目次や検索から探せます。

## ガイドを更新する

公開ファイルは `docs/` にあります。手元で確認するには `docs/index.html` をブラウザーで開いてください。GitHub Pagesは `main` の `/docs` を公開します。

`docs/guide.css` を変更するときは、`docs/` の全HTMLで `guide.css?v=...` のバージョンを同じ新しい値に更新してください。ブラウザーが新しいHTMLと一緒に対応するCSSを読み込みます。

練習用ファイルは `docs/samples/`、手順とCSVの列説明は `docs/samples.html` にあります。NLH・MIXのCSVを更新するときは、アプリの取込プレビューで正常行数を確認してください。大会ファイルの更新には、架空のデータを使った簡易モードの大会を「大会データ」から書き出します。

## 配布版を更新する

- `docs/releases.html` に新しいバージョン、公開日、新機能・改善点を追記し、以前の履歴を残します。
- `docs/download.html` のバージョン、リリースURL、3種類のインストーラーのファイル名・サイズ・SHA-256・照合コマンドを、実際の生成物に合わせて更新します。
- GitHubリリース本文の冒頭には、Windows x64版、Mac Appleシリコン版、Mac Intel版の直接ダウンロードリンクを置きます。「Source code」は公開ガイドのファイル一式である旨も案内します。
- 公開後は更新履歴とダウンロードの導線を開き、各ファイルがダウンロードできることと公開されたサイズ・SHA-256が一致することを確認します。
