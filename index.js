// Anda bisa merujuk ke kode Python lengkap sebelumnya, 
// atau menggunakan kerangka ini untuk JavaScript:

const { Client } = require('pg');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '.env.local') });

// --- Fungsi Koneksi Database ---
const client = new Client({
    connectionString: process.env.DATABASE_URL
});

// --- Fungsi Mapping Data (Contoh M1) ---
function mapVendorA(data) {
    const DISCOUNT = 0.10;
    return data.map(item => {
        // [cite: 139] Ubah dari string ke integer
        const originalPrice = parseInt(item.hrg); 
        // [cite: 143] Berikan Diskon 10%
        const finalPrice = Math.round(originalPrice * (1 - DISCOUNT)); 
        
        // [cite: 140] Normalisasi Stok
        const stokStatus = item.ket_stok.toLowerCase() === 'habis' ? 'Habis' : 'Tersedia';

        return {
            id_produk: item.kd_produk,
            nama_produk: item.nm_brg,
            harga_final: finalPrice,
            stok_status: stokStatus,
            sumber_vendor: 'Vendor A (Warung)',
            kategori: 'General'
        };
    });
}

// Tambahkan mapVendorB(data) dan mapVendorC(data) di sini.

// --- Logika Utama Integrasi & Penyimpanan ---
async function runIntegration() {
    try {
        await client.connect();
        console.log('✅ Terkoneksi ke database Neon.');

        // 1. [cite: 134] Consume Data (Ambil data dari file JSON simulasi)
        const dataA = JSON.parse(fs.readFileSync('vendor_a.json', 'utf8'));
        const dataB = JSON.parse(fs.readFileSync('vendor_b.json', 'utf8'));
        const dataC = JSON.parse(fs.readFileSync('vendor_c.json', 'utf8'));

        // 2. [cite: 135] Mapping & Normalisasi
        const mappedA = mapVendorA(dataA);
        // ... panggil fungsi mapVendorB dan mapVendorC
        
        const finalData = mappedA; // + mappedB + mappedC;

        // Kosongkan tabel produk lama
        await client.query('TRUNCATE TABLE products RESTART IDENTITY;'); 

        // 3. Menyimpan (INSERT) data ke Neon
        for (const product of finalData) {
            const query = `
                INSERT INTO products (id_produk, nama_produk, harga_final, stok_status, sumber_vendor, kategori)
                VALUES ($1, $2, $3, $4, $5, $6);
            `;
            const values = [
                product.id_produk,
                product.nama_produk,
                product.harga_final,
                product.stok_status,
                product.sumber_vendor,
                product.kategori
            ];
            await client.query(query, values);
        }

        console.log(`✅ Berhasil menyimpan ${finalData.length} produk ke Neon.`);
    } catch (error) {
        console.error('❌ Eror saat menjalankan integrasi:', error.message);
    } finally {
        await client.end();
        console.log('Koneksi database ditutup.');
    }
}

runIntegration();