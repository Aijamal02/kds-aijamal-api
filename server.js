const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.json({
    message: "CityTaste Restoran Grubu Karar Destek Sistemi API",
    version: "1.0.0",
    endpoint: "/api/data",
    description: "Tüm şubeler ve her şubenin tüm metriklerini döndürür",
    queryParams: {
      months: "Kaç ay geriye gidilecek (varsayılan: 12)",
    },
  });
});

const dataRoutes = require("./routes/data");

app.use("/api/data", dataRoutes);

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: "Bir hata oluştu",
    message: err.message,
  });
});

app.listen(PORT, () => {
  console.log(`Server ${PORT} portunda çalışıyor`);
});
