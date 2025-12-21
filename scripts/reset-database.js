const mysql = require("mysql2/promise");
require("dotenv").config();

async function resetDatabase() {
  let connection;

  try {
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || "localhost",
      user: process.env.DB_USER || "root",
      password: process.env.DB_PASSWORD || "354657",
      port: process.env.DB_PORT || 3306,
      multipleStatements: true,
    });

    console.log("MySQL sunucusuna bağlandı");

    await connection.query("DROP DATABASE IF EXISTS `kds-aijamal`");
    console.log("Eski veritabanı silindi");

    const fs = require("fs");
    const path = require("path");
    const schemaPath = path.join(__dirname, "../database/schema.sql");
    const schema = fs.readFileSync(schemaPath, "utf8");

    console.log("Yeni veritabanı şeması oluşturuluyor...");
    await connection.query(schema);

    console.log("Veritabanı başarıyla sıfırlandı!");
  } catch (error) {
    console.error("Hata:", error.message);
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

resetDatabase();
