const mysql = require("mysql2/promise");
require("dotenv").config();

async function seedData() {
  let connection;

  try {
    connection = await mysql.createConnection({
      host: process.env.DB_HOST || "localhost",
      user: process.env.DB_USER || "root",
      password: process.env.DB_PASSWORD || "354657",
      database: process.env.DB_NAME || "kds-aijamal",
      port: process.env.DB_PORT || 3306,
    });

    console.log("Veritabanına bağlandı");

    const [branches] = await connection.query(
      "SELECT branch_id, branch_name FROM branches"
    );

    if (branches.length === 0) {
      console.log("Şube bulunamadı. Önce şubeleri oluşturun.");
      return;
    }

    const months = [];
    for (let i = 11; i >= 0; i--) {
      const date = new Date();
      date.setMonth(date.getMonth() - i);
      months.push(
        `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(
          2,
          "0"
        )}-01`
      );
    }

    console.log("Örnek veri oluşturuluyor...");

    for (const branch of branches) {
      for (let metricType = 1; metricType <= 6; metricType++) {
        for (const month of months) {
          let baseValue = 0;
          const randomFactor = Math.random() * 0.3 + 0.85;

          switch (metricType) {
            case 1:
              baseValue = 500000 + Math.random() * 200000;
              break;
            case 2:
              baseValue = 2000 + Math.random() * 800;
              break;
            case 3:
              baseValue = 200 + Math.random() * 50;
              break;
            case 4:
              baseValue = 3.5 + Math.random() * 1.5;
              break;
            case 5:
              baseValue = 3.0 + Math.random() * 2.0;
              break;
            case 6:
              baseValue = 50000 + Math.random() * 30000;
              break;
          }

          const value = (baseValue * randomFactor).toFixed(2);

          await connection.query(
            `INSERT INTO branch_metrics (branch_id, metric_type, metric_month, metric_value)
             VALUES (?, ?, ?, ?)
             ON DUPLICATE KEY UPDATE metric_value = ?`,
            [branch.branch_id, metricType, month, value, value]
          );
        }
      }
      console.log(`${branch.branch_name} için veriler oluşturuldu`);
    }

    console.log("Örnek veri başarıyla oluşturuldu!");
  } catch (error) {
    console.error("Hata:", error.message);
    process.exit(1);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

seedData();
