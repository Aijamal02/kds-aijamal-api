const mysql = require("mysql2/promise");
require("dotenv").config();

const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "354657",
  database: process.env.DB_NAME || "kds-aijamal",
  port: process.env.DB_PORT || 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 0,
});

pool
  .getConnection()
  .then((connection) => {
    console.log("MySQL veritabanına başarıyla bağlandı");
    connection.release();
  })
  .catch((err) => {
    console.error("Veritabanı bağlantı hatası:", err.message);
  });

module.exports = pool;
