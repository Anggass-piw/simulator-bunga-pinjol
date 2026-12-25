# simulator-bunga-pinjol

Aplikasi web statis simulator pinjaman: cicilan bunga flat, perhitungan APR/IRR bulanan dengan bisection, jadwal amortisasi, dan perbandingan pinjol vs bank.

## Struktur Proyek

```
simulator-bunga-pinjol/
├── .gitignore
├── index.html
├── css/
│   ├── style.css
├── js/
│   ├── amortization.js
│   ├── comparisonChart.js
│   ├── effectiveRate.js
```

## Cara Menjalankan

```bash
pip install -r requirements.txt
# Buka index.html langsung di browser, atau:
python3 -m http.server 8000
```

Semua perhitungan berjalan di browser (client-side).

## Catatan Data

Data di folder `data/` adalah data sintetis/contoh yang dihasilkan dengan seed tetap
agar proyek dapat dijalankan langsung. Ganti dengan data asli (BMKG, BPS, OpenStreetMap,
dsb.) dengan skema kolom yang sama.

## Lisensi

MIT
