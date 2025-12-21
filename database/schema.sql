-- CityTaste Restoran Grubu Karar Destek Sistemi - Basitleştirilmiş Veritabanı Şeması

CREATE DATABASE IF NOT EXISTS `kds-aijamal` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE `kds-aijamal`;

-- Birimler Tablosu (en önce oluşturulmalı, metric_types buna bağımlı)
CREATE TABLE units (
    unit_id INT PRIMARY KEY AUTO_INCREMENT,
    unit_code VARCHAR(20) UNIQUE NOT NULL,
    unit_name VARCHAR(50) NOT NULL,
    unit_symbol VARCHAR(10) COMMENT 'TL, adet, puan vb.'
) ENGINE=InnoDB;

-- Metrik Tipleri Tablosu (units ve branch_metrics'e bağımlı)
CREATE TABLE metric_types (
    metric_type_id INT PRIMARY KEY,
    metric_name VARCHAR(100) NOT NULL,
    metric_description TEXT,
    unit_id INT NOT NULL COMMENT 'units tablosuna foreign key',
    FOREIGN KEY (unit_id) REFERENCES units(unit_id) ON DELETE RESTRICT,
    INDEX idx_unit (unit_id)
) ENGINE=InnoDB;

-- Şubeler Tablosu
CREATE TABLE branches (
    branch_id INT PRIMARY KEY AUTO_INCREMENT,
    branch_name VARCHAR(100) NOT NULL,
    branch_code VARCHAR(20) UNIQUE NOT NULL,
    city VARCHAR(50) NOT NULL,
    status ENUM('active', 'inactive') DEFAULT 'active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Şube Metrikleri Tablosu
-- Her şube için 6 farklı metrik, son 12 ay verisi
CREATE TABLE branch_metrics (
    metric_id INT PRIMARY KEY AUTO_INCREMENT,
    branch_id INT NOT NULL,
    metric_type INT NOT NULL COMMENT 'metric_types tablosuna foreign key',
    metric_month DATE NOT NULL COMMENT 'YYYY-MM-01 formatında ay',
    metric_value DECIMAL(15, 2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (branch_id) REFERENCES branches(branch_id) ON DELETE CASCADE,
    FOREIGN KEY (metric_type) REFERENCES metric_types(metric_type_id) ON DELETE RESTRICT,
    UNIQUE KEY unique_branch_metric_month (branch_id, metric_type, metric_month),
    INDEX idx_branch (branch_id),
    INDEX idx_metric_type (metric_type),
    INDEX idx_month (metric_month)
) ENGINE=InnoDB;

-- Örnek veri: Birimler
INSERT INTO units (unit_code, unit_name, unit_symbol) VALUES
('TL', 'Türk Lirası', 'TL'),
('ADET', 'Adet', 'adet'),
('PUAN', 'Puan', 'puan');

-- Örnek veri: Metrik tipleri
INSERT INTO metric_types (metric_type_id, metric_name, metric_description, unit_id) VALUES
(1, 'Aylık Gelir', 'Toplam aylık satış geliri', 1),
(2, 'Sipariş Sayısı', 'Aylık toplam sipariş adedi', 2),
(3, 'Ortalama Sipariş Değeri', 'Sipariş başına ortalama tutar', 1),
(4, 'Müşteri Memnuniyeti', 'Ortalama müşteri memnuniyet puanı', 3),
(5, 'Personel Performansı', 'Ortalama personel performans skoru', 3),
(6, 'Kampanya Etkinliği', 'Kampanya sonucu gelir artışı', 1);

-- Örnek şubeler
INSERT INTO branches (branch_name, branch_code, city) VALUES
('Uskudar', 'USK', 'Istanbul'),
('Nisantasi', 'NIS', 'Istanbul'),
('Bornova', 'BOR', 'Izmir'),
('Beypazari', 'BEY', 'Ankara');
