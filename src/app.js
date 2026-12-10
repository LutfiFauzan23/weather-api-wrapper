// File: src/app.js
const express = require('express');
const weatherRoutes = require('./routes/weatherRoutes');
const rateLimiter = require('./middleware/rateLimiter');

const app = express();

// Percayai reverse proxy pertama (wajib untuk akurasi rate limiter di cloud PaaS)
app.set('trust proxy', 1);

app.use(express.json());
app.use(rateLimiter);

app.get('/', (req, res) => {
  res.status(200).json({
    message: "Weather API is running"
  });
});

app.use('/weather', weatherRoutes);

module.exports = app;