# ページ遷移図

### サイト構造

すでに授業で紹介している，Mermaidによる図も使用できる．
簡単な図しか描画できないが編集が簡単なので，設計・検討段階に下書きツールとして使用すると良い．

### 京葉線システム（keiyo2）の現在のページ遷移

`keiyo2/app.js` と `keiyo2/views/keiyo2*.ejs` の実際の動きに合わせた図（`app5.js` の京葉線部分と同じ動き）．
矢印のラベルは「押すもの（HTTPメソッド リソース名）」を表す．
「登録処理」「更新処理」「削除処理」は画面ではなく，サーバが処理を行う段階である．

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

#### HTTPメソッドとリソース名

機能 | メソッド | リソース名 | 表示・処理
-|-|-|-
一覧表示 | GET | /keiyo2 | keiyo2.ejs
追加画面 | GET | /keiyo2/create | /public/keiyo2_new.html にリダイレクト
登録処理 | POST | /keiyo2 | station2に追加し，keiyo2.ejsを表示
詳細表示 | GET | /keiyo2/:number | keiyo2_detail.ejs
編集画面 | GET | /keiyo2/edit/:number | keiyo2_edit.ejs
更新処理 | POST | /keiyo2/update/:number | station2を書き換え，/keiyo2 にリダイレクト
削除画面 | GET | /keiyo2/delete/:number | keiyo2_delete.ejs（確認ページ）
削除処理 | POST | /keiyo2/delete/:number | station2から削除し，/keiyo2 にリダイレクト

`:number` は配列 station2 の何番目か（0から）を表す．駅のidとは別物である．

### 設計案（自作システム用の下書き）

以前に書いた案．一覧から直接編集・削除へ進むボタンは，京葉線システムにはまだ無い．
自作システムで採用する場合は，3システムで揃えること．

```mermaid
stateDiagram-v2
    [*] --> 一覧表示
    一覧表示 --> 詳細表示: 駅名からリンク
    一覧表示 --> 削除画面:削除ボタン
    一覧表示 --> 編集画面:編集ボタン
    詳細表示 --> 編集画面: 編集ボタン
    編集画面 --> 登録
    登録 --> 一覧表示
    一覧表示 --> 追加画面: 追加ボタン
    追加画面 --> 登録
    詳細表示 --> 削除画面: 削除ボタン
    削除画面 --> 一覧表示
```
