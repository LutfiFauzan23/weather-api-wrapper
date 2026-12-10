// File: index.js
const app = require('./src/app');
const config = require('./src/config/config');
const redisClient = require('./src/config/redis');

// Jalankan server hanya saat dijalankan langsung (lokal), bukan saat di-import Vercel
if (require.main === module) {
  const server = app.listen(config.PORT, () => {
    console.log(`[SERVER] Server berjalan di port ${config.PORT}`);
  });

  const gracefulShutdown = async (signal) => {
    console.log(`\n[SHUTDOWN] Menerima sinyal ${signal}. Memulai graceful shutdown...`);

    setTimeout(() => {
      console.error('[SHUTDOWN] Batas waktu habis, memaksa keluar...');
      process.exit(1);
    }, 10000);

    server.close(async () => {
      console.log('[SERVER] Server HTTP berhasil ditutup.');
      try {
        if (redisClient.isOpen) {
          await redisClient.quit();
          console.log('[REDIS] Koneksi Redis berhasil ditutup.');
        }
        process.exit(0);
      } catch (error) {
        console.error('[SHUTDOWN ERROR] Gagal menutup koneksi Redis:', error.message);
        process.exit(1);
      }
    });
  };

  process.on('SIGINT', () => gracefulShutdown('SIGINT'));
  process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
}

module.exports = app;