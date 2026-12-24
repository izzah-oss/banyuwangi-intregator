# banyuwangi-intregator

Layanan dan skrip integrasi data produk multi-vendor berbasis Node.js & PostgreSQL (Neon) untuk menormalisasi format data vendor (seperti `vendorA` dan `vendor-b`) ke skema terpadu.

## Live Deployment
- Production: https://banyuwangi-intregator.vercel.app

## Alur Integrasi
1. **Consume:** Membaca data sumber vendor (di skrip contoh menggunakan file JSON simulasi seperti `vendor_b.json`, serta disiapkan untuk `vendor_a.json` / `vendor_c.json`).
2. **Mapping & Normalisasi:** Menstandarkan field dan tipe data (contoh `mapVendorA`: konversi harga string ke integer, diskon 10%, dan normalisasi status stok `Tersedia` / `Habis`).
3. **Sync ke Neon:** Mengosongkan tabel `products` (`TRUNCATE TABLE products RESTART IDENTITY`) lalu menyimpan hasil `INSERT` (`id_produk`, `nama_produk`, `harga_final`, `stok_status`, `sumber_vendor`, `kategori`).

## Struktur Project
- `.gitignore` — Mengabaikan `node_modules/`, file environment (`.env*`), log, dan file sistem
- `index.js` & `server.js` — Entry point layanan / server integrasi
- `vendor_b.json` — Data simulasi Vendor B
- `package.json` & `package-lock.json` — Dependensi dan lockfile project

## Menjalankan Secara Lokal
```bash
npm install
node index.js
```
