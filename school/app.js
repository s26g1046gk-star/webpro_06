"use strict";
// ブルーアーカイブの学園一覧
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
// どこから起動しても，このフォルダの views と public を使う
app.set('views', __dirname + '/views');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

// students（実装生徒数）：日本版でプレイアブルとして実装されている生徒の人数（衣装違いは同じ生徒として1人．2026年12月26日時点）
// 分からない学園は null にする（画面では「不明」と表示）
let school = [
  { id:1, name:"トリニティ総合学園", council:"ティーパーティー", students:28, motif:"イギリス", favorite:"柚鳥ナツ" },
  { id:2, name:"ミレニアムサイエンススクール", council:"セミナー", students:25, motif:"ニューヨーク（推定）", favorite:"飛鳥馬トキ" },
  { id:3, name:"ゲヘナ学園", council:"万魔殿（パンデモニウム・ソサエティー）", students:24, motif:"ドイツ（推定）", favorite:"黒舘ハルナ" },
  { id:4, name:"アビドス高等学校", council:"対策委員会", students:5, motif:"エジプト", favorite:"砂狼シロコ" },
  { id:5, name:"百鬼夜行連合学院", council:"陰陽部", students:17, motif:"日本", favorite:"里浜ウミカ" },
  { id:6, name:"レッドウィンター連邦学園", council:"レッドウィンター事務局", students:13, motif:"ロシア（ソ連）", favorite:"天見ノドカ" },
  { id:7, name:"山海経高級中学校", council:"玄龍門", students:8, motif:"中国", favorite:"春原ココナ" },
  { id:8, name:"ワイルドハント芸術学院", council:"芸術評議会", students:9, motif:"イタリア（推定）", favorite:"白尾エリ" },
];

// 実装生徒数の入力欄が空なら null（不明），数字があれば数値にする
function toStudents( value ) {
  if( value === undefined || value === "" ) return null;
  return Number( value );
}

// 一覧
app.get("/school", (req, res) => {
  res.render('school', {data: school});
});

// 追加画面
app.get("/school/create", (req, res) => {
  res.redirect('/public/school_new.html');
});

// 詳細
app.get("/school/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = school[ number ];
  res.render('school_detail', {id: number, data: detail} );
});

// 削除の確認画面（まだ消さない）
app.get("/school/delete/:number", (req, res) => {
  const number = req.params.number;
  res.render('school_delete', {id: number, data: school[number]});
});

// 削除処理
app.post("/school/delete/:number", (req, res) => {
  school.splice(req.params.number, 1);
  res.redirect('/school');
});

// 登録処理
app.post("/school", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = Math.max(0, ...school.map(s => s.id)) + 1;
  const name = req.body.name;
  const council = req.body.council;
  const students = toStudents( req.body.students );
  const motif = req.body.motif;
  const favorite = req.body.favorite;
  school.push( { id: id, name: name, council: council, students: students, motif: motif, favorite: favorite } );
  console.log( school );
  res.redirect('/school');
});

// 編集画面
app.get("/school/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = school[ number ];
  res.render('school_edit', {id: number, data: detail} );
});

// 更新処理
app.post("/school/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  school[req.params.number].name = req.body.name;
  school[req.params.number].council = req.body.council;
  school[req.params.number].students = toStudents( req.body.students );
  school[req.params.number].motif = req.body.motif;
  school[req.params.number].favorite = req.body.favorite;
  console.log( school );
  res.redirect('/school');
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
