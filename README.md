# Anemia Prediction UI

Aplikasi React + Bootstrap untuk prediksi anemia dengan form input 6 field.

## Fitur

- Form input dengan 6 field:
  - Jenis Kelamin (Laki-laki/Perempuan)
  - Hemoglobin (g/dL)
  - MCH - Mean Corpuscular Hemoglobin (pg)
  - MCHC - Mean Corpuscular Hemoglobin Concentration (g/dL)
  - MCV (fL)
  - HB/MCV Ratio
- Tombol submit "Prediksi"
- Integrasi dengan API
- UI responsif menggunakan Bootstrap 5

## Instalasi

1. Install dependencies:
```bash
npm install
```

2. Buat file `.env` (opsional):
```bash
cp .env.example .env
```

Edit `.env` dan set `VITE_API_BASE_URL` sesuai dengan URL API backend Anda.

3. Jalankan development server:
```bash
npm run dev
```

4. Build untuk production:
```bash
npm run build
```

## Konfigurasi API

Edit file `src/services/api.js` untuk mengubah:
- Base URL API (atau gunakan environment variable `VITE_API_BASE_URL`)
- Endpoint API (default: `/predict`)
- Request headers atau interceptors sesuai kebutuhan

## Struktur Proyek

```
anemia-ui/
├── src/
│   ├── components/
│   │   └── AnemiaForm.jsx    # Komponen form
│   ├── services/
│   │   └── api.js            # Service untuk API calls
│   ├── App.jsx               # Komponen utama
│   └── main.jsx              # Entry point
├── index.html
├── vite.config.js
└── package.json
```
