# 管理者向け仕様書

この文書は，次の3つのWebアプリケーションを動かす人（管理者）のための説明書である．3つは1つのリポジトリにまとめて入っている．

システム | フォルダ | 起動コマンド | 開くアドレス
-|-|-|-
キヴォトスの学園一覧 | school/ | node school/app.js | http://localhost:8080/school
日本の主要都市一覧 | city/ | node city/app.js | http://localhost:8080/city
コミケで行きたいサークル一覧 | circle/ | node circle/app.js | http://localhost:8080/circle

ソースコード：https://github.com/s26g1046gk-star/webpro_06

## 1. 動作環境

- Node.js（開発者のパソコン：v26.9.0）
- npm
- git
- Webブラウザ（Safari，Chrome など）

## 2. インストール方法

1. ターミナルを開き，ソースコードを置きたいフォルダに移動する．
2. GitHub からソースコードを取得する．

   ```bash
   git clone https://github.com/s26g1046gk-star/webpro_06.git
   cd webpro_06
   ```

3. 必要なモジュール（express，ejs）をインストールする．

   ```bash
   npm install
   ```

   node_modules というフォルダができれば完了である．

## 3. 起動方法

webpro_06 フォルダで，動かしたいシステムの起動コマンドを入力する．例えば学園一覧の場合は次のとおり．

```bash
node school/app.js
```

Example app listening on port 8080! と表示されれば起動できている．
Webブラウザで http://localhost:8080/school を開く．

注意：

- 3つのシステムはどれもポート8080を使うため，同時には1つしか起動できない．別のシステムに切り替えるときは，先に起動中のものを終了する．
- 各システムは自分のフォルダの views と public を使うので，どのフォルダから起動しても動く．

## 4. 終了方法

起動したターミナルで **Ctrl + C** を押す．

## 5. 起動できない場合

表示されるメッセージ | 原因 | 対処
-|-|-
Error: listen EADDRINUSE: address already in use（後ろに :::8080 などが続く） | ポート8080を別のプログラムが使っている（別のシステムを起動したままなど） | 起動中のターミナルで Ctrl + C を押して終了してから，もう一度起動する
Error: Cannot find module のあとに express と表示される | モジュールがインストールされていない | webpro_06 フォルダで npm install を実行する
Error: Cannot find module のあとに …/app.js と表示される | 起動コマンドのファイル名やフォルダが違う | webpro_06 フォルダにいるか，school/app.js などの名前が正しいかを確認する
command not found: node | Node.js がインストールされていない | Node.js をインストールする

## 6. 分かっている不具合

- 存在しない番号（例：/school/99）を開くとエラー（500）になる．
- データはプログラム内の変数に保存しているため，サーバを終了・再起動すると，追加・編集・削除した内容は消えて最初の状態に戻る．
- 学園一覧の実装生徒数は2026年12月26日時点の情報であり，ゲームのアップデートで実際の数と変わる．
- サークル一覧の値段，スペース番号，配置は当日までに変わる可能性がある．
