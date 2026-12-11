# Weather API Wrapper Service

Penyedia layanan API Wrapper cuaca berbasis Node.js dan Express.js yang terintegrasi dengan Visual Crossing Weather API, dilengkapi sistem in-memory caching Redis, rate limiting, dan validasi input.

## Fitur Utama
- **Weather Data Wrapping:** Mengambil data cuaca aktual dan mentransformasi format respon menjadi ringkas.
- **In-Memory Caching (Redis):** Mengoptimalkan performa response dan menghemat kuota panggil API luar dengan TTL 12 jam.
- **Cache Status Header:** Menyediakan custom HTTP Header `X-Cache` ('HIT' / 'MISS') untuk transparansi caching.
- **Security & Rate Limiting:** Pembatasan frekuensi request hingga 100 request per 15 menit per IP.
- **Defensive Input Validation:** Mencegah panggilan API luar dari input nama kota yang tidak valid.
- **Comprehensive Error Handling:** Penanganan error terstruktur sesuai status code HTTP standar.

## Tech Stack
- **Runtime:** Node.js
- **Framework:** Express.js
- **HTTP Client:** Axios
- **In-Memory Store:** Redis (via Docker)
- **Rate Limiter:** express-rate-limit
- **Config Management:** dotenv

## Prasyarat Sistem
- Node.js (v18+)
- Docker Desktop (untuk menjalankan Redis)
- Git

## Panduan Instalasi Lokal

### Clone Repositori
```bash
git clone https://github.com/LutfiFauzan23/weather-api-wrapper.git
cd weather-api-wrapper

## Live Deployment
- **Base URL:** https://weather-api-wrapper-xxxx.onrender.com
- **Health Check:** https://weather-api-wrapper-xxxx.onrender.com/health
- **Sample Weather Endpoint:** https://weather-api-wrapper-xxxx.onrender.com/weather/Jakarta