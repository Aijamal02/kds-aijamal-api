# CityTaste Restoran Grubu - Karar Destek Sistemi API

CityTaste Restoran Grubu için geliştirilmiş basitleştirilmiş karar destek sistemi API'si. 4 şube için 6 farklı metrik ile son 12 aya ait verileri karşılaştırır.

## Özellikler

- 📊 4 şube için 6 farklı metrik takibi
- 📈 Şubeler arası metrik karşılaştırması
- 📉 Son 12 aya ait aylık veri analizi

## Teknolojiler

- Node.js
- Express.js
- MySQL
- MySQL2 (Promise-based)

## Kurulum

1. Bağımlılıkları yükleyin:

```bash
npm install
```

2. `.env` dosyasını oluşturun:

```bash
cp .env.example .env
```

3. `.env` dosyasını düzenleyin ve veritabanı bilgilerinizi girin:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=354657
DB_NAME=kds-aijamal
DB_PORT=3306
PORT=3000
```

4. Veritabanını oluşturun:

```bash
npm run init-db
```

5. Örnek verileri yükleyin (opsiyonel):

```bash
npm run seed
```

6. Sunucuyu başlatın:

```bash
npm start
```

Geliştirme modu için:

```bash
npm run dev
```

## API Endpoint

### Tek Endpoint

- `GET /api/data` - Tüm şubeleri ve her şubenin tüm metriklerini döndürür

**Query Parametreleri:**

- `months` - Kaç ay geriye gidilecek (varsayılan: 12)

**Dönüş Yapısı:**

```json
{
  "branches": [
    {
      "branch_id": 1,
      "branch_name": "Uskudar",
      "branch_code": "USK",
      "city": "Istanbul",
      "status": "active",
      "metrics": [
        {
          "metric_type_id": 1,
          "metric_name": "Aylık Gelir",
          "metric_description": "Toplam aylık satış geliri",
          "unit": {
            "unit_id": 1,
            "unit_code": "TL",
            "unit_name": "Türk Lirası",
            "unit_symbol": "TL"
          },
          "data": [
            { "month": "2024-01-01", "value": 123.45 },
            { "month": "2024-02-01", "value": 234.56 },
            ...
          ]
        },
        ...
      ]
    },
    ...
  ]
}
```

## Metrik Tipleri

1. Aylık Gelir (TL)
2. Sipariş Sayısı (adet)
3. Ortalama Sipariş Değeri (TL)
4. Müşteri Memnuniyeti (puan)
5. Personel Performansı (puan)
6. Kampanya Etkinliği (TL)

## Veritabanı Yapısı

Sistem 4 tablo içerir:

- **branches**: Şube bilgileri (4 şube)
- **branch_metrics**: Her şube için 6 metrik, son 12 ay verisi
- **metric_types**: Metrik tipleri açıklamaları (referans tablosu)
- **units**: Birimler tablosu (TL, adet, puan)

## Örnek Kullanım

Tüm şubeler ve tüm metrikleri almak:

```bash
GET /api/data
```

Son 6 ay verisi için:

```bash
GET /api/data?months=6
```

## Lisans

ISC
