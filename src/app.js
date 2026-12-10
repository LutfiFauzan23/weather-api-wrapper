// File: src/app.js
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const weatherRoutes = require('./routes/weatherRoutes');
const rateLimiter = require('./middleware/rateLimiter');
const redisClient = require('./config/redis');

const app = express();

// Normalisasi path jika Vercel meneruskan URL dengan awalan /api
app.use((req, res, next) => {
  if (req.url.startsWith('/api/')) {
    req.url = req.url.replace(/^\/api/, '') || '/';
  } else if (req.url === '/api') {
    req.url = '/';
  }
  next();
});

// 1. Percayai reverse proxy pertama di cloud
app.set('trust proxy', 1);

// 2. Pasang HTTP Security Headers
app.use(helmet());

// 3. Konfigurasi CORS (Izinkan akses publik hanya untuk method GET)
app.use(cors({
  origin: '*',
  methods: ['GET']
}));

app.use(express.json());

// 4. Pasang Rate Limiter secara global
app.use(rateLimiter);

// Root Endpoint
app.get('/', (req, res) => {
  res.status(200).json({
    message: "Weather API is running"
  });
});

// Deep Health Check Endpoint
app.get('/health', async (req, res) => {
  try {
    const redisPing = await redisClient.ping();
    const isRedisHealthy = redisPing === 'PONG';

    if (!isRedisHealthy) {
      return res.status(503).json({
        status: "ERROR",
        timestamp: new Date().toISOString(),
        uptime: Math.floor(process.uptime()),
        dependencies: {
          redis: "disconnected"
        }
      });
    }

    res.status(200).json({
      status: "OK",
      timestamp: new Date().toISOString(),
      uptime: Math.floor(process.uptime()),
      dependencies: {
        redis: "connected"
      }
    });
  } catch (error) {
    res.status(503).json({
      status: "ERROR",
      timestamp: new Date().toISOString(),
      uptime: Math.floor(process.uptime()),
      dependencies: {
        redis: "disconnected",
        error: error.message
      }
    });
  }
});

app.use('/weather', weatherRoutes);

module.exports = app;