const express = require('express');
const fs = require('fs'); // Modul untuk membaca file
const path = require('path');
const app = express();
const PORT = 5002;
const filePath = path.join(__dirname, 'vendor_b.json');
let vendorBData = [];
// membaca file json pas server dimulai
try {
    const rawData = fs.readFileSync(filePath, 'utf8');
    vendorBData = JSON.parse(rawData);
    console.log('Data Vendor B berhasil dimuat.');
} catch (error) {
    console.error('Gagal membaca atau mem-parse vendor_b.json:', error);
}
// mendefinisikan endpoint API
app.get('/api/v2/products/distro', (req, res) => {
    res.json(vendorBData); //mendefinisikan data JSON
});

// menjalankan server
app.listen(PORT, () => {
    console.log(`Vendor B API berjalan di http://localhost:${PORT}/api/v2/products/distro`);
});