"use strict";
// コミケ（C109）1日目に開発者が行きたいサークルの一覧
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
// どこから起動しても，このフォルダの views と public を使う
app.set('views', __dirname + '/views');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

let circle = [
  { id:1, name:"ビバーク・パーク", author:"びばーく", price:500, space:"東エ21b", genre:"ブルーアーカイブ", place:"島" },
  { id:2, name:"湊凛", author:"みなりん", price:500, space:"東ク46a", genre:"ブルーアーカイブ", place:"島" },
  { id:3, name:"いもむすめ。", author:"荻pote", price:4000, space:"東ア04ab", genre:"ブルーアーカイブ", place:"シャッター" },
  { id:4, name:"ミラクルバーン", author:"比宮じょーず", price:1500, space:"東ア19ab", genre:"ブルーアーカイブ", place:"シャッター" },
  { id:5, name:"ギロチン銀座", author:"ギロチン銀座", price:500, space:"東ク23a", genre:"ブルーアーカイブ", place:"島" },
  { id:6, name:"さつまいも畑", author:"ねっこ", price:1500, space:"東タ46ab", genre:"ブルーアーカイブ，魔法少女の魔女裁判", place:"島" },
];

// 次に追加するサークルのid（削除した後に追加しても重複しないように，1ずつ増やす）
let nextId = 7;

// 一覧
app.get("/circle", (req, res) => {
  res.render('circle', {data: circle});
});

// 追加画面
app.get("/circle/create", (req, res) => {
  res.redirect('/public/circle_new.html');
});

// 詳細
app.get("/circle/:number", (req, res) => {
  const number = req.params.number;
  const detail = circle[ number ];
  res.render('circle_detail', {id: number, data: detail} );
});

// 削除の確認画面（まだ消さない）
app.get("/circle/delete/:number", (req, res) => {
  const number = req.params.number;
  res.render('circle_delete', {id: number, data: circle[number]});
});

// 削除処理
app.post("/circle/delete/:number", (req, res) => {
  circle.splice(req.params.number, 1);
  res.redirect('/circle');
});

// 登録処理
app.post("/circle", (req, res) => {
  const id = nextId;
  nextId += 1;
  const name = req.body.name;
  const author = req.body.author;
  const price = req.body.price;
  const space = req.body.space;
  const genre = req.body.genre;
  const place = req.body.place;
  circle.push( { id: id, name: name, author: author, price: price, space: space, genre: genre, place: place } );
  console.log( circle );
  res.redirect('/circle');
});

// 編集画面
app.get("/circle/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = circle[ number ];
  res.render('circle_edit', {id: number, data: detail} );
});

// 更新処理
app.post("/circle/update/:number", (req, res) => {
  circle[req.params.number].name = req.body.name;
  circle[req.params.number].author = req.body.author;
  circle[req.params.number].price = req.body.price;
  circle[req.params.number].space = req.body.space;
  circle[req.params.number].genre = req.body.genre;
  circle[req.params.number].place = req.body.place;
  console.log( circle );
  res.redirect('/circle');
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
