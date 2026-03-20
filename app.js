const express = require("express");
const pool = require("./db.js");
const app = express(); //인스턴스 생성
const cors = require("cors");
app.use(express.json());
// 계층(Layer)에 바로 넣었다면 경로는 항상 /opt/파일명 입니다.
app.use(cors());
app.listen(3000, async () => {
  const query = `show tables`;
  const result = await pool.query(query);
  console.log(result);
});
app.get("/board", async (req, res) => {
  const query = `select * from board`;
  const [result] = await pool.query(query);
  res.json(result);
});
app.get("/board/:no", async (req, res) => {
  const query = `select * from board where no =?`;
  const [result] = await pool.query(query, [req.params.no]);
  res.json(result[0]);
});
app.post("/board", async (req, res) => {
  console.log(req.body);
  const query = `insert into board (title,content,writer) values(?,?,?)`;
  const result = await pool.query(query, [
    req.body.title,
    req.body.content,
    req.body.writer,
  ]);
  res.json(result);
});
app.delete("/board/:no", async (req, res) => {
  const query = `delete from board where no=?`;
  const result = await pool.query(query, [req.params.no]);
  res.json(result);
});
