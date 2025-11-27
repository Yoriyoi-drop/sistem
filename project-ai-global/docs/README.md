# AI Global - Dokumentasi Lengkap

## Deskripsi Proyek

AI Global adalah platform komprehensif untuk mengorkestrasi workflow AI menggunakan LangGraph dan n8n, dengan dukungan multi-bahasa dan optimalisasi untuk pasar Asia-Pasifik.

## Arsitektur Sistem

### Frontend
- **Framework**: Next.js 15 (React)
- **Styling**: Tailwind CSS
- **Visualisasi Data**: Recharts
- **Manajemen Status**: React Hooks

### Backend
- **Framework**: Node.js dengan Express
- **Database**: PostgreSQL
- **Cache**: Redis
- **Keamanan**: JWT, Helmet, Rate limiting
- **Validasi**: express-validator

## Instalasi

### Prerequisites
- Node.js (v16 atau lebih tinggi)
- PostgreSQL
- Redis
- Docker (opsional, untuk deployment dengan container)

### Instalasi Langkah Demi Langkah

1. Clone repositori:
```bash
git clone <repository-url>
cd project-ai-global
```

2. Instal dependensi frontend:
```bash
cd frontend
npm install
```

3. Instal dependensi backend:
```bash
cd ../backend
npm install
```

4. Buat file environment:
```bash
# Di root direktori proyek
cp .env.example .env
# Perbarui file .env dengan konfigurasi Anda
```

5. Jalankan layanan:
```bash
# Di direktori backend
npm run dev

# Di direktori frontend
npm run dev
```

## Struktur Direktori

```
project-ai-global/
├── frontend/                 # Aplikasi React (Next.js)
│   ├── public/               # Aset statis
│   ├── src/
│   │   ├── app/              # Router Next.js 13+
│   │   ├── components/       # Komponen React
│   │   ├── hooks/            # React hooks kustom
│   │   ├── lib/              # Utilitas dan wrapper API
│   │   └── styles/           # Gaya global
├── backend/                  # API Node.js (Express)
│   ├── src/
│   │   ├── config/           # Konfigurasi database dan Redis
│   │   ├── routes/           # Definisi route API
│   │   ├── controllers/      # Handler permintaan
│   │   ├── services/         # Logika bisnis
│   │   ├── middleware/       # Middleware Express
│   │   └── models/           # Model database
├── docs/                     # Dokumentasi
├── docker-compose.yml        # Konfigurasi Docker
└── .env                      # Variabel environment
```

## API Endpoints

### Otentikasi
- `POST /api/auth/register` - Registrasi pengguna baru
- `POST /api/auth/login` - Login pengguna
- `GET /api/auth/profile` - Ambil profil pengguna (memerlukan otentikasi)
- `POST /api/auth/refresh-token` - Perbarui token akses
- `POST /api/auth/logout` - Logout pengguna

### Pricing
- `GET /api/pricing` - Ambil semua rencana harga
- `GET /api/pricing/region/:regionCode` - Ambil harga untuk wilayah tertentu
- `POST /api/pricing/estimate` - Kalkulasi estimasi harga

### LangGraph
- `GET /api/langgraph/status` - Ambil status layanan LangGraph
- `POST /api/langgraph/execute` - Eksekusi workflow LangGraph
- `GET /api/langgraph/history` - Ambil riwayat eksekusi

### n8n
- `GET /api/n8n/status` - Ambil status layanan n8n
- `POST /api/n8n/execute` - Eksekusi workflow n8n
- `GET /api/n8n/history` - Ambil riwayat eksekusi

## Konfigurasi Keamanan

Proyek ini menerapkan berbagai lapisan keamanan:

1. **Keamanan HTTP** dengan Helmet.js
2. **Rate Limiting** untuk mencegah serangan DDoS
3. **Sanitasi Input** untuk mencegah XSS
4. **Validasi Input** dengan express-validator
5. **Otentikasi JWT** untuk endpoint yang dilindungi
6. **HTTP Parameter Pollution Protection** dengan hpp

## Deployment

Gunakan Docker Compose untuk menjalankan keseluruhan stack aplikasi:

```bash
docker-compose up --build
```

### Production Deployment
1. Pastikan semua kredensial disimpan dengan aman
2. Gunakan environment variables untuk konfigurasi
3. Aktifkan HTTPS
4. Gunakan reverse proxy seperti Nginx

## Best Practices

- Gunakan JWT dengan refresh token untuk manajemen sesi
- Validasi dan sanitasi semua input dari pengguna
- Gunakan HTTPS di semua lingkungan
- Gunakan connection pooling untuk database
- Implementasikan logging yang komprehensif
- Gunakan CORS dengan hati-hati

## Dukungan Multi-bahasa

Aplikasi mendukung berbagai bahasa dengan fokus pada wilayah Asia-Pasifik:
- Bahasa Inggris
- Bahasa Indonesia
- Bahasa Jepang
- Bahasa Korea
- Bahasa Cina
- Bahasa Thailand
- Bahasa Vietnam

## Tim Pengembang

Tim pengembang AI Global berfokus pada:
- Pengembangan fitur AI yang inovatif
- Keamanan dan privasi pengguna
- Skalabilitas sistem
- Pengalaman pengguna yang optimal

## Lisensi

Proyek ini dilisensikan di bawah Lisensi MIT - lihat file [LICENSE](LICENSE) untuk detail lengkap.