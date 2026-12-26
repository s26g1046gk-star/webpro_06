# 【例】京葉線駅データベース（keiyo2）開発者向け仕様書

> この文書は，仕様書の書き方を確認するための**例**である．
> 京葉線システムは授業の見本であり，レポートで開発する3つのシステムには含めない．

## 1. 概要

京葉線の駅の情報（駅コード，駅名，乗り換え路線，乗降客数，東京駅からの距離）を，Webブラウザから一覧表示・詳細表示・追加・編集・削除できるWebアプリケーションである．

- サーバ：Node.js + Express
- 画面の作成：EJS（テンプレートエンジン）
- データの保存：サーバのプログラム内の変数 `station2`（データベースは使わない）
- プログラム：`keiyo2/app.js`（先頭に `"use strict";` を付けている）．授業の `app5.js` から京葉線の部分だけを取り出したもの
- 画面のファイル：`keiyo2/views/`（EJS），`keiyo2/public/`（HTML）
- 起動方法：`node keiyo2/app.js`（ポート8080）

この文書の読者は，このプログラムを改良しようとする開発者（自分を含む）を想定している．

## 2. データ構造

駅のデータは，配列 `station2` に1駅1オブジェクトとして記録する．

項目名 | 型 | 内容 | 例
-|-|-|-
id | 数値 | 駅を区別する番号．追加時に「今あるidの最大値＋1」を割り当てる | 1
code | 文字列 | 駅ナンバリングの駅コード | JE01
name | 文字列 | 駅名 | 東京駅
change | 文字列 | 乗り換えできる路線（無い場合は空文字） | 総武本線，中央線，etc
passengers | 数値 | 1日の乗車人員 | 403831
distance | 数値 | 東京駅からの距離（km） | 0

```javascript
let station2 = [
  { id:1, code:"JE01", name:"東京駅", change:"総武本線，中央線，etc", passengers:403831, distance:0 },
  // 以下略（初期データは7駅）
];
```

注意：

- `id` と，リソース名に含まれる「番号」（`:number`）は別物である．`:number` は配列 `station2` の何番目か（0から数える）を表す．削除すると後ろの要素が前に詰まるため，id と配列の位置は一致しなくなる．
- 追加・編集でフォームから受け取った値は文字列のまま記録される（passengers，distance も文字列になる）．
- サーバを終了すると，追加・編集・削除の内容は消え，初期データに戻る．

## 3. ページ遷移

### 3.1 ページ遷移図

矢印のラベルは「押すもの（HTTPメソッド リソース名）」を表す．「登録処理」「更新処理」「削除処理」は画面ではなく，サーバが処理を行う段階である．

```mermaid
stateDiagram-v2
    [*] --> 一覧表示: GET /keiyo2
    一覧表示 --> 詳細表示: 駅名からリンク（GET /keiyo2/番号）
    一覧表示 --> 追加画面: 追加リンク（GET /keiyo2/create）
    追加画面 --> 登録処理: 登録ボタン（POST /keiyo2）
    登録処理 --> 一覧表示: 一覧を表示
    詳細表示 --> 編集画面: 編集リンク（GET /keiyo2/edit/番号）
    編集画面 --> 更新処理: 登録ボタン（POST /keiyo2/update/番号）
    更新処理 --> 一覧表示: リダイレクト（GET /keiyo2）
    編集画面 --> 一覧表示: 駅一覧に戻るリンク
    詳細表示 --> 削除画面: 削除リンク（GET /keiyo2/delete/番号）
    削除画面 --> 削除処理: 削除ボタン（POST /keiyo2/delete/番号）
    削除処理 --> 一覧表示: リダイレクト（GET /keiyo2）
    削除画面 --> 一覧表示: 駅一覧に戻るリンク
    詳細表示 --> 一覧表示: 駅一覧に戻るリンク
```

### 3.2 HTTPメソッドとリソース名一覧

機能 | メソッド | リソース名 | 表示するファイル・処理後の表示
-|-|-|-
一覧表示 | GET | /keiyo2 | keiyo2/views/keiyo2.ejs
追加画面 | GET | /keiyo2/create | /public/keiyo2_new.html にリダイレクト（実体は keiyo2/public/keiyo2_new.html）
登録処理 | POST | /keiyo2 | keiyo2/views/keiyo2.ejs（一覧）を表示
詳細表示 | GET | /keiyo2/:number | keiyo2/views/keiyo2_detail.ejs
編集画面 | GET | /keiyo2/edit/:number | keiyo2/views/keiyo2_edit.ejs
更新処理 | POST | /keiyo2/update/:number | /keiyo2 にリダイレクト
削除確認画面 | GET | /keiyo2/delete/:number | keiyo2/views/keiyo2_delete.ejs
削除処理 | POST | /keiyo2/delete/:number | /keiyo2 にリダイレクト

データを表示するだけの操作は GET，データを変更する操作は POST とした．

## 4. リソース名ごとの機能の詳細

### GET /keiyo2（一覧表示）

- `station2` の全データを `keiyo2.ejs` に渡し，ID，駅コード，駅名の表を表示する．
- 駅名は詳細表示（`/keiyo2/番号`）へのリンクになる．番号は表の上から0，1，2…である．
- 表の下に追加画面へのリンクを置く．

### GET /keiyo2/create（追加画面）

- 静的ファイル `/public/keiyo2_new.html` にリダイレクトする．
- フォームの入力項目：code（必須），name（必須），change，passengers（必須），distance（必須）．
- 登録ボタンで `POST /keiyo2` に送信する．

### POST /keiyo2（登録処理）

- パラメータ：code，name，change，passengers，distance（フォームから送られる）．
- id を「今あるidの最大値＋1」で決め，`station2` の末尾に追加する．
- 追加後の一覧を表示する．

### GET /keiyo2/:number（詳細表示）

- `station2[number]` のデータを `keiyo2_detail.ejs` で表示する（駅コード，駅名，乗り換え線，東京駅からの距離）．
- 編集リンク，削除リンク，一覧に戻るリンクを置く．

### GET /keiyo2/edit/:number（編集画面）

- `station2[number]` の現在の値を入力欄に入れたフォームを表示する．
- 登録ボタンで `POST /keiyo2/update/:number` に送信する．送信先の番号には，サーバから受け取った配列の番号をそのまま使う．

### POST /keiyo2/update/:number（更新処理）

- `station2[number]` の code，name，change，passengers，distance を，送られた値で書き換える．id は変えない．
- 書き換え後，`/keiyo2` にリダイレクトする．

### GET /keiyo2/delete/:number（削除確認画面）

- 「○○駅を削除して良いですか？」と表示する．**この時点ではデータを削除しない．**
- 削除ボタンで `POST /keiyo2/delete/:number` に送信する．

### POST /keiyo2/delete/:number（削除処理）

- `station2.splice(number, 1)` で配列から削除する．
- 削除後，`/keiyo2` にリダイレクトする．

## 5. 授業で説明していない技術

- `Math.max(0, ...station2.map(s => s.id))`：追加時のidの決定に使用．`map` で全駅の id を取り出し，`...`（スプレッド構文）で `Math.max` に渡して最大値を求める．`0` は駅が1つも無い場合のため．削除後に追加しても id が重複しないようにするために採用した．

（授業で扱ったかどうかは自分で確認して書き直すこと．）

## 6. 今後の課題（分かっている不具合）

- 存在しない番号（例：`/keiyo2/99`）を開くとエラー（500）になる．番号のチェックをしていない．
- 入力値のチェックをしていない（数値欄に文字を入れても登録できる）．
- 登録処理の後はリダイレクトせずに一覧を表示しているため，その画面で再読み込みすると同じデータがもう一度追加される．
- 詳細表示に乗降客数（passengers）を表示していない．
- サーバを終了するとデータが初期状態に戻る．
