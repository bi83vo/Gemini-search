## 使い方
### 拡張機能の準備
1.`manifest.json`、`background.js`、`content.js`、`icon.png`を全て同一フォルダに保存
2. vivaldiで`chrome://extensions`に移動
3. 上記3ファイルを保存したフォルダを**非パッケージ拡張機能を読み込む**でよみこむ
### カスタム検索エンジンの準備
1. `設定>検索>検索エンジン`に移動
2. +ボタンを押して新規検索エンジンを追加
   名称：Gemini
   ニックネーム：ge（お好きなものにしてください）
   URL：`https://gemini.google.com/app?q=%s`
