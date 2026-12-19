# こにー / Konny — VRChat Profile

[公開サイト](https://konny-profile.vercel.app/) · React 18 / Vite / Three.js

## 3D表示

スクロール位置に合わせて、星空の湖から写真帳、ゲーム、作品、コーチ歴、連絡先へカメラが移動します。アバター、蝶、ダイス、ノートPCをクリックまたはタップすると、それぞれアバターの切り替え、趣味の切り替え、ゲームの選択、紹介映像の表示ができます。写真帳の最初の11枚は横ドラッグで回せます。写真を押すと拡大し、「写真一覧」から全アルバムを開けます。各操作にはHTMLのボタンもあります。

ヘッダーで動きを止めると、同じ端末で次に開いたときも停止します。OSの視差効果を減らす設定にも対応しています。WebGL 2が使えない場合や描画を続けられなくなった場合は通常のページ表示に切り替わります。

## ローカルでの確認

1. 初回は `npm ci` で依存パッケージをインストールします。
2. `npm run dev` で開発サーバーを起動し、ターミナルに表示されたURLを開きます。通常は http://localhost:5173/ です。
3. `npm run build` で本番用の `dist/` と簡易配信用の `bundle.jsx` を生成します。画像やリンク先ファイル、SNS向けメタデータは `npm run check` で検査できます。
4. `npm run preview` で本番ビルドを確認します。まとめて実行する場合は `npm start` でビルドとプレビューを行えます。

Vercelは `vercel.json` に従ってビルドし、`dist/` を配信します。公開前にスマホ幅でのメニュー、アバター切り替え、Discord IDコピー、ギャラリーのページ送りと拡大、検索（Ctrl / ⌘ + K）を確認します。

## 更新箇所

- `src/data/content.js` に自己紹介、連絡先、趣味、ゲーム、作品、コーチ歴をまとめています。
- `src/components/Hero.jsx` はアバター、`HobbiesSection.jsx` は自己紹介と趣味、`DevSection.jsx` はアプリの紹介映像、`DetailedProfile.jsx` はダイアログで表示する詳細です。閉じている内容も公開情報です。
- `src/components/GallerySection.jsx` の `captions` がギャラリー冒頭の写真と代替テキストを指定します。キーは `gallery-manifest.json` の写真IDです。
- `src/components/Space.jsx` が描画を開始し、`src/space/journey.js` が各セクションの実寸からカメラの経路を決めます。`src/space/` に背景、水面、立体、写真、光の描画処理があります。
- `style.css` は全体、`space.css` は3D表示時のスタイルです。湖の背景は `assets/nocturne.webp`、通常表示は `assets/twilight.webp`、SNSの共有画像は `assets/konny-nocturne.jpg` です。英字フォントのライセンスは `assets/fonts/`、Three.jsのライセンスは `assets/three-LICENSE.txt` にあります。
- `site.config.json` に本番URLとSNS向けの情報を設定します。簡易配信用に `index.html` の値も揃えます。

## 写真の追加

公開する写真を `写真/` 配下の該当フォルダへ入れ、Python と Pillow が使える環境で `npm run photos` を実行します。生成した `写真/_thumbs/` と `gallery-manifest.json` を確認し、再ビルドします。表示用の画像は長辺最大960pxで、一覧と拡大表示の両方から参照します。

## 簡易配信

プロジェクト直下で `npm run sync` を実行してから `python -m http.server 8080 --bind 127.0.0.1` を使う方法もあります。この場合はReactをCDNから読み込み、3Dを省いた通常表示になります。3Dを確認する場合は `npm run dev` またはビルド後の `npm run preview` を使います。
