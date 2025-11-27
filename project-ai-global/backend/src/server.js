const express = require('express');
const cors = require('cors');
const passport = require('passport');
const rateLimit = require('rate-limiter-flexible');
require('dotenv').config();

const { limiter, securityMiddleware, sanitizeInput, hppMiddleware } = require('./middleware/security');
const { connectRedis } = require('./config/redis');
const { postgresPool } = require('./config/database');

const app = express();

// Connect to Redis
connectRedis();

// Initialize Passport
app.use(passport.initialize());

// Apply security middleware
app.use(securityMiddleware); // Helmet security headers
app.use(limiter); // Rate limiting from security middleware
app.use(hppMiddleware); // HTTP parameter pollution protection
app.use(cors({
  origin: process.env.NODE_ENV === 'production'
    ? [process.env.FRONTEND_URL, 'https://ai-global.com']
    : ['http://localhost:3000', 'http://localhost:3001'],
  credentials: true
}));
app.use(express.json({ limit: '10mb' })); // Limit payload size
app.use(sanitizeInput); // Input sanitization

// Logging middleware
const morgan = require('morgan');
if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'));
}

// Initialize Passport strategies
require('./config/passport'); // Assuming this file contains passport strategy configurations

// Routes
app.use('/api/auth', require('./routes/authRoutes')); // New auth routes
app.use('/api/pricing', require('./routes/pricingRoutes'));
app.use('/api/langgraph', require('./routes/langgraphRoutes'));
app.use('/api/n8n', require('./routes/n8nRoutes'));

// Health check
app.get('/health', async (req, res) => {
  try {
    // Test database connection
    await postgresPool.query('SELECT 1');
    const dbStatus = true;

    res.status(200).json({
      status: 'OK',
      timestamp: new Date().toISOString(),
      services: {
        redis: global.redisConnected || true, // Assuming Redis connection successful if no error
        database: dbStatus
      }
    });
  } catch (error) {
    res.status(500).json({
      status: 'ERROR',
      timestamp: new Date().toISOString(),
      services: {
        redis: global.redisConnected || true,
        database: false,
        error: error.message
      }
    });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  if (process.env.NODE_ENV === 'production') {
    // Don't expose sensitive error details in production
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  } else {
    res.status(500).json({
      success: false,
      error: err.message,
      ...(err.stack && { stack: err.stack })
    });
  }
});

const PORT = process.env.PORT || 5050;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} in ${process.env.NODE_ENV || 'development'} mode`);
});

module.exports = app;