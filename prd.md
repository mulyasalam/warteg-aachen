# PRD — Project Requirements Document

## 1. Overview
Banyak pelanggan restoran mengalami kesulitan menunggu pelayan untuk melihat menu atau memesan makanan. Di sisi lain, bergantung pada aplikasi pihak ketiga seringkali memotong margin keuntungan restoran. Aplikasi ini bertujuan untuk menyediakan website mandiri yang **sangat mudah digunakan** untuk **Warteg Restaurant (Aachen)**, berlokasi di Alexianergraben 47, 52062 Aachen. Pelanggan dapat langsung memilih untuk melihat menu lengkap secara visual, memesan makanan, atau melakukan reservasi meja. Website ini juga menampilkan **badge kepercayaan (Social Proof)** berupa rating 4.7/5 dari 346 ulasan pelanggan asli, serta mendukung dua mode pelayanan: **Makan di Tempat** dan **Bawa Pulang**. Untuk pihak restoran, aplikasi dilengkapi dengan **Panel Admin yang lengkap** dan dukungan multibahasa (Indonesia, Jerman, Inggris) guna melayani komunitas lokal dan internasional di Aachen secara efisien.

## 2. Requirements
- **Target Pengguna:** 
  1. *Customer (Pelanggan):* Warga lokal, mahasiswa, dan turis internasional di Aachen yang menginginkan cara praktis melihat menu, memesan (Dine-in/Take-away), atau membuat reservasi.
  2. *Admin/Staf Restoran:* Membutuhkan panel terpadu untuk mengelola menu, memantau pesanan masuk, mengatur jadwal reservasi, dan melihat ringkasan aktivitas tanpa kerumitan teknis.
- **Platform:** Aplikasi Berbasis Web (Web App) yang responsif. Harus tampil rapi baik di layar HP pelanggan maupun di layar komputer/tablet kasir.
- **Nilai Jual Utama:** Kemudahan penggunaan dengan halaman beranda yang terstruktur jelas. Menyediakan pemilih bahasa (ID/DE/EN) di pojok kanan atas, menampilkan badge kepercayaan rating 4.7, serta memisahkan opsi **"Pesan Sekarang"** dan **"Reservasi Meja"** secara instan.
- **Tujuan Sukses Pengguna (First Win):** Pelanggan langsung mengenali identitas restoran, melihat rating positif, memilih bahasa sesuai kenyamanan, dan langsung menekan tombol pesan atau reservasi dalam hitungan detik.

## 3. Core Features
**Untuk Pelanggan (Customer):**
- **Multilingual & Locale Toggle:** Tombol pemilih bahasa (Indonesia, German, English) yang mengubah seluruh tampilan antarmuka dan teks secara instan tanpa reload halaman.
- **Social Proof & Branding:** Menampilkan nama restoran, lokasi (Alexianergraben 47), jam operasional, dan widget rating **4.7 ★ (346 Ulasan)** di bagian hero landing page untuk meningkatkan kepercayaan.
- **Katalog Menu Digital & Unggulan:** Daftar makanan/minuman dengan foto, deskripsi, harga, dan status ketersediaan. Item seperti *Nasi Iga Bakar, Nasi Goreng Tektek, Bami Goreng Tek-Tek, Tahu Isi,* dan *Bebek* dapat ditandai sebagai "Menu Unggulan" agar lebih menonjol.
- **Pemesanan Mandiri (Order Web):** Fitur keranjang belanja dengan pilihan Mode Pelayanan (**Makan di Tempat / Bawa Pulang**). Pelanggan memasukkan nama, nomor meja (jika dine-in), atau nomor telepon (jika take-away), lalu mengirim pesanan. Sistem langsung menampilkan halaman konfirmasi sukses tanpa pelacakan status lanjutan di sisi pelanggan.
- **Reservasi Meja (Booking):** Fitur untuk memilih tanggal, waktu, jumlah tamu, dan nomor telepon guna memesan meja secara advance. Pelanggan dapat memantau status reservasi (Pending -> Dikonfirmasi -> Selesai/Batal) melalui halaman tracking sederhana.
- **Tracking Reservasi:** Satu-satunya fitur pelacakan yang tersedia di sisi pelanggan adalah untuk reservasi meja, menjamin ekspektasi kedatangan dapat dikelola dengan baik.

**Untuk Restoran (Admin Panel Lengkap):**
- **Manajemen Menu & Highlight:** Admin dapat menambah, mengedit, atau menghapus menu, memperbarui harga, mengunggah foto, serta menonaktifkan item yang habis. Admin dapat menandai item sebagai "Unggulan" untuk ditampilkan di sorotan customer.
- **Manajemen Pesanan Masuk (Multi-Mode):** Dashboard real-time yang memfilter pesanan berdasarkan Mode Pelayanan (Dine-in, Take-away). Admin mengubah status pesanan secara internal (PENDING -> PREPARING -> READY -> COMPLETED/CANCELLED) untuk keperluan operasional dapur dan kasir. Status ini bersifat internal dan tidak ditampilkan kepada pelanggan.
- **Manajemen Reservasi:** Dashboard untuk melihat daftar reservasi, mengonfirmasi ketersediaan meja, mengubah status (Pending -> Dikonfirmasi -> Selesai/Batal), dan mengantisipasi kapasitas harian. Status yang diperbarui oleh admin akan terlihat oleh pelanggan melalui halaman tracking reservasi.
- **Pengaturan Dasar Website:** Konfigurasi teks statis (jam buka, alamat, tautan media sosial), toggle notifikasi pesanan baru, dan manajemen badge rating (opsional update manual).

## 4. User Flow
**Perjalanan Pelanggan:**
1. Pelanggan mengakses website restoran.
2. **Halaman Utama (Landing Page)** muncul menampilkan identitas Warteg Restaurant Aachen, lokasi, jam buka, badge **★ 4.7 (346 Ulasan)**, tombol pilih bahasa (ID/DE/EN), dan dua aksi utama: **"Pesan Sekarang"** dan **"Reservasi Meja"**.
3. *Jalur Pemesanan:* Pelanggan memilih "Pesan Sekarang" -> sistem menampilkan katalog menu (dengan sorotan menu unggulan) -> pelanggan menambah item ke keranjang -> menekan checkout -> memilih Mode Pelayanan (Makan di Tempat / Bawa Pulang) -> mengisi data tambahan (Nomor Meja atau Nomor Telepon) -> menekan "Kirim Pesanan" -> sistem menampilkan halaman konfirmasi sukses pesanan. (Tanpa pelacakan status lanjutan di sisi pelanggan).
4. *Jalur Reservasi:* Pelanggan memilih "Reservasi Meja" -> mengisi form (nama, telepon, tanggal, waktu, jumlah orang) -> menekan "Buat Reservasi" -> sistem menampilkan kode konfirmasi & status reservasi. Pelanggan dapat kembali ke halaman tracking reservasi untuk memantau perkembangan status yang diperbarui oleh admin.

**Perjalanan Admin/Staf:**
1. Staf login ke Panel Web Admin.
2. Dashboard menampilkan ringkasan aktivitas hari ini: pesanan masuk baru (dikelompokkan berdasarkan mode pelayanan), pesanan yang sedang diproses, reservasi yang akan datang, dan menu yang hampir habis.
3. Staf memproses pesanan: mengubah status secara internal untuk operasional dapur/kasir, mencetak struk (Dine-in/Takeaway), atau menyiapkan paket untuk pelanggan. Perubahan status ini tidak dipublikasikan ke halaman pelanggan.
4. Staf mengelola reservasi: mengonfirmasi via telepon/SMS sistem, menyesuaikan jadwal, atau membatalkan jika kapasitas penuh. Status diperbarui dan dapat dilihat pelanggan melalui halaman tracking reservasi.

## 5. Architecture
Sistem ini menggunakan arsitektur web modern terpadu di mana tampilan pelanggan dan panel admin berjalan di atas satu codebase Next.js. Routing i18n menangani permintaan bahasa, mode pelayanan dilacak di tingkat session, dan semua data transaksi disimpan secara persisten menggunakan database cloud-native PostgreSQL melalui Neon.

```mermaid
sequenceDiagram
    participant P as Pelanggan
    participant W as Website (Next.js)
    participant S as Sistem & Database (Neon PostgreSQL)
    participant A as Panel Admin

    P->>W: Buka website
    W-->>P: Tampilkan Landing Page (Lokasi, Rating 4.7★, Toggle Bahasa, 2 Tombol Utama)
    
    P->>W: Pilih Bahasa (ID/DE/EN)
    W->>W: Render UI dalam bahasa terpilih
    
    alt Jalur Pemesanan
        P->>W: Pilih "Pesan Sekarang"
        W->>S: Minta data menu (termasuk flag 'is_featured')
        S-->>W: Kirim daftar makanan & status ketersediaan
        W-->>P: Tampilkan katalog dengan sorotan menu unggulan
        P->>W: Tambah item ke keranjang & Checkout
        P->>W: Pilih Mode Pelayanan (Dine-in/Take-away) & isi data
        W->>S: Kirim rincian pesanan & mode layanan
        S->>S: Simpan pesanan ke Neon PostgreSQL (status awal: PENDING)
        S-->>A: Munculkan pesanan di dashboard staf
        S-->>W: Berikan referensi pesanan sukses
        W-->>P: Tampilkan halaman konfirmasi pesanan (tanpa tracking lanjutan)
    else Jalur Reservasi
        P->>W: Pilih "Reservasi Meja"
        P->>W: Isi form & kirim data
        W->>S: Kirim data reservasi
        S->>S: Simpan reservasi ke Neon PostgreSQL (status awal: PENDING)
        S-->>A: Munculkan di daftar reservasi staf
        S-->>W: Berikan kode konfirmasi
        W-->>P: Tampilkan status & kode reservasi
        note over A: Admin dapat mengupdate status reservasi<br/>yang akan terlihat oleh pelanggan via tracking page
    end
```

## 6. Database Schema
Struktur penyimpanan data dirancang menggunakan tipe data native PostgreSQL untuk performa dan keandalan tinggi melalui Neon. Skema ini mengakomodasi mode pelayanan (Dine-in & Take-away), penandaan menu unggulan, preferensi bahasa admin, logika status internal pesanan, serta pelacakan status reservasi.

1. **USERS (Pengguna/Staf):** Data akses panel admin.
   - `id`: UUID (PK)
   - `email`: VARCHAR(255) UNIQUE
   - `password`: TEXT (hashed)
   - `preferred_language`: VARCHAR(2) DEFAULT 'id'
2. **MENUS (Daftar Menu):** Informasi makanan dan minuman.
   - `id`: UUID (PK)
   - `name`: VARCHAR(255)
   - `name_translations`: JSONB (opsional, untuk terjemahan nama/deskripsi)
   - `description`: TEXT
   - `price`: NUMERIC(10,2)
   - `image_url`: TEXT
   - `is_available`: BOOLEAN DEFAULT TRUE
   - `is_featured`: BOOLEAN DEFAULT FALSE
   - `category`: VARCHAR(100)
3. **ORDERS (Pesanan):** Data pesanan masuk. Status hanya dikelola internal admin.
   - `id`: UUID (PK)
   - `customer_name`: VARCHAR(255)
   - `service_mode`: VARCHAR(20) CHECK IN ('DINE_IN', 'TAKEAWAY')
   - `table_number`: VARCHAR(10) (nullable)
   - `phone_number`: VARCHAR(50)
   - `total_price`: NUMERIC(10,2)
   - `status`: VARCHAR(20) DEFAULT 'PENDING' CHECK IN ('PENDING', 'PREPARING', 'READY', 'COMPLETED', 'CANCELLED')
   - `created_at`: TIMESTAMPTZ DEFAULT NOW()
4. **ORDER_ITEMS (Rincian Pesanan):** Detail item dalam satu pesanan.
   - `id`: UUID (PK)
   - `order_id`: UUID (FK ke ORDERS)
   - `menu_id`: UUID (FK ke MENUS)
   - `quantity`: INTEGER
5. **RESERVATIONS (Reservasi):** Data booking meja. Status dapat dipantau pelanggan.
   - `id`: UUID (PK)
   - `customer_name`: VARCHAR(255)
   - `phone_number`: VARCHAR(50)
   - `reservation_date`: DATE
   - `reservation_time`: TIME
   - `number_of_people`: INTEGER
   - `status`: VARCHAR(20) DEFAULT 'PENDING' CHECK IN ('PENDING', 'CONFIRMED', 'COMPLETED', 'CANCELLED')
   - `created_at`: TIMESTAMPTZ DEFAULT NOW()

```mermaid
erDiagram
    USERS {
        uuid id PK
        varchar email
        text password
        varchar preferred_language
    }
    MENUS {
        uuid id PK
        varchar name
        jsonb name_translations
        text description
        numeric price
        text image_url
        bool is_available
        bool is_featured
        varchar category
    }
    ORDERS {
        uuid id PK
        varchar customer_name
        varchar service_mode
        varchar table_number
        varchar phone_number
        numeric total_price
        varchar status
        timestamptz created_at
    }
    ORDER_ITEMS {
        uuid id PK
        uuid order_id FK
        uuid menu_id FK
        int quantity
    }
    RESERVATIONS {
        uuid id PK
        varchar customer_name
        varchar phone_number
        date reservation_date
        time reservation_time
        int number_of_people
        varchar status
        timestamptz created_at
    }

    ORDERS ||--|{ ORDER_ITEMS : "memiliki rincian"
    MENUS ||--o{ ORDER_ITEMS : "terdaftar dalam"
```

## 7. Tech Stack
Arsitektur teknologi dipilih untuk performa tinggi, kemudahan pengembangan, skalabilitas restoran, dan dukungan multibahasa native:

- **Framework Web:** `Next.js 14+ (App Router)` — Menangani frontend (customer + admin), server-side API, dan routing i18n secara efisien.
- **Styling & UI:** `Tailwind CSS` & `shadcn/ui` — Komponen antarmuka yang bersih, aksesibel, dan siap responsif untuk mobile/desktop.
- **Database:** `Neon PostgreSQL` — Database cloud-native yang menyediakan arsitektur serverless, skalabilitas otomatis, koneksi berkelanjutan, dan backup point-in-time. Sangat cocok untuk data transaksi restoran yang membutuhkan keandalan tinggi tanpa overhead infrastruktur database tradisional.
- **ORM:** `Drizzle ORM` — Typing aman, performa tinggi, dan kompatible penuh dengan PostgreSQL/Neon. Memudahkan migrasi schema dan optimasi query.
- **Autentikasi:** `Better Auth` — Manajemen sesi login admin yang aman, lightweight, dan kompatibel dengan Next.js.
- **Internasionalisasi (i18n):** `next-intl` — Library standar Next.js untuk routing bahasa, manajemen terjemahan (ID/DE/EN), dan format mata uang/waktu sesuai locale (EUR/DE-AT timezone).
- **Deployment:** `Vercel` atau `Railway` — Hosting modern dengan CI/CD otomatis, SSL gratis, dan scaling otomatis sesuai trafik pelanggan.
