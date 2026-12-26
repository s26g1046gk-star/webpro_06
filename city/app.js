"use strict";
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
// どこから起動しても，このフォルダの views と public を使う
app.set('views', __dirname + '/views');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

let city = [
  { id:1, pref:"北海道", name:"札幌市", feature:"スープカレー", population:197, gone:"あり" },
  { id:2, pref:"宮城県", name:"仙台市", feature:"牛たん", population:109, gone:"なし" },
  { id:3, pref:"神奈川県", name:"横浜市", feature:"中華街", population:377, gone:"あり" },
  { id:4, pref:"愛知県", name:"名古屋市", feature:"矢場とん", population:233, gone:"あり" },
  { id:5, pref:"京都府", name:"京都市", feature:"抹茶", population:146, gone:"あり" },
  { id:6, pref:"大阪府", name:"大阪市", feature:"たこ焼き", population:275, gone:"あり" },
  { id:7, pref:"福岡県", name:"福岡市", feature:"博多ラーメン", population:161, gone:"なし" },
];

// 一覧
app.get("/city", (req, res) => {
  res.render('city', {data: city});
});

// 追加画面
app.get("/city/create", (req, res) => {
  res.redirect('/public/city_new.html');
});

// 詳細
app.get("/city/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = city[ number ];
  res.render('city_detail', {id: number, data: detail} );
});

// 削除の確認画面（まだ消さない）
app.get("/city/delete/:number", (req, res) => {
  const number = req.params.number;
  res.render('city_delete', {id: number, data: city[number]});
});

// 削除処理
app.post("/city/delete/:number", (req, res) => {
  city.splice(req.params.number, 1);
  res.redirect('/city');
});

// 登録処理
app.post("/city", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = Math.max(0, ...city.map(c => c.id)) + 1;
  const pref = req.body.pref;
  const name = req.body.name;
  const feature = req.body.feature;
  const population = Number(req.body.population);
  const gone = req.body.gone;
  city.push( { id: id, pref: pref, name: name, feature: feature, population: population, gone: gone } );
  console.log( city );
  res.redirect('/city');
});

// 編集画面
app.get("/city/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = city[ number ];
  res.render('city_edit', {id: number, data: detail} );
});

// 更新処理
app.post("/city/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  city[req.params.number].pref = req.body.pref;
  city[req.params.number].name = req.body.name;
  city[req.params.number].feature = req.body.feature;
  city[req.params.number].population = Number(req.body.population);
  city[req.params.number].gone = req.body.gone;
  console.log( city );
  res.redirect('/city');
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
