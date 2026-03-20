require("dotenv").config();
const mysql = require("mysql2/promise");
const fs = require("fs");
const CA_PATH = "opt/global-bundle.pem";
// 파일 존재 여부 확인 및 읽기 (핸들러 외부에서 수행하여 성능 최적화)
let caContent;
caContent = fs.readFileSync(CA_PATH);

const pool = mysql.createPool({
  host: process.env.HOST,
  user: process.env.USER,
  password: process.env.PASS,
  database: process.env.NAME,
  ssl: {
    ca: caContent, // 읽어온 인증서 전체 내용 전달
  },
});

module.exports = pool;
