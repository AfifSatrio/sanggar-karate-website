-- ============================================================
-- Schema untuk Website Sanggar Karate
-- Jalankan SQL ini di Supabase SQL Editor
-- ============================================================

-- Tabel profil_pelatih (dibuat duluan karena direferensikan oleh jadwal_latihan)
CREATE TABLE profil_pelatih (
  id            SERIAL PRIMARY KEY,
  nama          TEXT NOT NULL,
  jabatan       TEXT NOT NULL,
  bio           TEXT,
  url_foto      TEXT,
  pengalaman_tahun INTEGER,
  peringkat     TEXT,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Tabel jadwal_latihan
CREATE TABLE jadwal_latihan (
  id            SERIAL PRIMARY KEY,
  hari          TEXT NOT NULL CHECK (hari IN ('Senin','Selasa','Rabu','Kamis','Jumat','Sabtu','Minggu')),
  waktu_mulai   TIME NOT NULL,
  waktu_selesai TIME NOT NULL,
  tempat        TEXT NOT NULL,
  kelas         TEXT NOT NULL,
  pelatih_id    INTEGER REFERENCES profil_pelatih(id) ON DELETE SET NULL,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Tabel dokumentasi
CREATE TABLE dokumentasi (
  id            SERIAL PRIMARY KEY,
  judul         TEXT NOT NULL,
  deskripsi     TEXT,
  url_foto      TEXT NOT NULL,
  tanggal       DATE NOT NULL,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Tabel biaya_kelas
CREATE TABLE biaya_kelas (
  id                  SERIAL PRIMARY KEY,
  nama_kelas          TEXT NOT NULL,
  deskripsi           TEXT,
  harga_bulanan       INTEGER NOT NULL,
  harga_pendaftaran   INTEGER NOT NULL,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- Row Level Security (RLS) — baca publik, tulis hanya admin
-- ============================================================

ALTER TABLE profil_pelatih ENABLE ROW LEVEL SECURITY;
ALTER TABLE jadwal_latihan ENABLE ROW LEVEL SECURITY;
ALTER TABLE dokumentasi    ENABLE ROW LEVEL SECURITY;
ALTER TABLE biaya_kelas    ENABLE ROW LEVEL SECURITY;

-- Izinkan semua orang membaca (untuk ditampilkan di website)
CREATE POLICY "Publik bisa membaca profil_pelatih"  ON profil_pelatih FOR SELECT USING (true);
CREATE POLICY "Publik bisa membaca jadwal_latihan"  ON jadwal_latihan FOR SELECT USING (true);
CREATE POLICY "Publik bisa membaca dokumentasi"     ON dokumentasi    FOR SELECT USING (true);
CREATE POLICY "Publik bisa membaca biaya_kelas"     ON biaya_kelas    FOR SELECT USING (true);

-- ============================================================
-- Data contoh
-- ============================================================

INSERT INTO profil_pelatih (nama, jabatan, bio, pengalaman_tahun, peringkat) VALUES
  ('Sensei Ahmad', 'Kepala Pelatih', 'Berpengalaman lebih dari 15 tahun di dunia karate.', 15, 'Dan 3'),
  ('Sensei Budi', 'Asisten Pelatih', 'Spesialis kata dan kumite untuk kategori junior.', 8, 'Dan 2');

INSERT INTO jadwal_latihan (hari, waktu_mulai, waktu_selesai, tempat, kelas, pelatih_id) VALUES
  ('Senin',  '16:00', '18:00', 'Dojo Utama', 'Pemula',    1),
  ('Rabu',   '16:00', '18:00', 'Dojo Utama', 'Menengah',  1),
  ('Jumat',  '16:00', '18:00', 'Dojo Utama', 'Lanjutan',  1),
  ('Sabtu',  '08:00', '10:00', 'Dojo Utama', 'Junior',    2);

INSERT INTO biaya_kelas (nama_kelas, deskripsi, harga_bulanan, harga_pendaftaran) VALUES
  ('Pemula',   'Untuk peserta yang baru memulai karate.',   150000, 100000),
  ('Menengah', 'Untuk peserta yang sudah menguasai dasar.', 175000, 100000),
  ('Lanjutan', 'Untuk peserta tingkat mahir.',              200000, 100000),
  ('Junior',   'Khusus anak-anak usia 5–12 tahun.',        150000,  75000);
