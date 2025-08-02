console.log('🔍 Starting NutriCoach.AI Backend...');

try {
  console.log('📦 Loading core modules...');
  const express = require('express');
  const cors = require('cors');
  const helmet = require('helmet');
  const compression = require('compression');
  const morgan = require('morgan');
  const rateLimit = require('express-rate-limit');
  
  console.log('📦 Loading environment config...');
  require('dotenv').config();

  console.log('📦 Loading custom modules...');
  
  // Try to load custom modules with fallbacks
  let logger;
  try {
    logger = require('./utils/logger');
    console.log('✅ Logger loaded successfully');
  } catch (err) {
    console.log('⚠️ Logger not found, using console fallback');
    logger = {
      info: console.log,
      error: console.error,
      warn: console.warn,
      debug: console.log
    };
  }

  let errorHandler;
  try {
    errorHandler = require('./middleware/errorHandler').errorHandler;
    console.log('✅ Error handler loaded successfully');
  } catch (err) {
    console.log('⚠️ Error handler not found, using basic fallback');
    errorHandler = (err, req, res, next) => {
      console.error('Error:', err);
      res.status(500).json({ error: 'Internal server error' });
    };
  }

  // Try to load routes with fallbacks
  let aiRoutes;
  try {
    aiRoutes = require('./routes/ai');
    console.log('✅ AI routes loaded successfully');
  } catch (err) {
    console.log('⚠️ AI routes not found, creating basic fallback');
    const router = express.Router();
    router.get('/test', (req, res) => {
      res.json({ message: 'AI service placeholder - configure routes for full functionality' });
    });
    aiRoutes = router;
  }

  let healthRoutes;
  try {
    healthRoutes = require('./routes/health');
    console.log('✅ Health routes loaded successfully');
  } catch (err) {
    console.log('⚠️ Health routes not found, creating basic fallback');
    const router = express.Router();
    router.get('/', (req, res) => {
      res.json({
        status: 'healthy',
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        message: 'Basic health check'
      });
    });
    healthRoutes = router;
  }

  console.log('🚀 Creating Express app...');
  const app = express();
  const PORT = process.env.PORT || 3001;

  console.log('⚙️ Setting up middleware...');
  
  // Rate limiting
  const limiter = rateLimit({
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000, // 15 minutes
    max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100,
    message: {
      error: 'Too many requests from this IP, please try again later.'
    }
  });

  // Apply middleware
  app.use(helmet());
  app.use(compression());
  app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true
  }));
  app.use(limiter);
  app.use(morgan('combined', { 
    stream: { 
      write: message => logger.info(message.trim()) 
    } 
  }));
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true, limit: '10mb' }));

  console.log('🛤️ Setting up routes...');

  // Health check endpoint
  app.get('/health', (req, res) => {
    res.status(200).json({
      status: 'healthy',
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV || 'development',
      version: '1.0.0',
      message: 'NutriCoach.AI Backend API is running!',
      uptime: process.uptime(),
      memory: process.memoryUsage()
    });
  });

  // API Routes
  app.use('/api/health', healthRoutes);
  app.use('/api/ai', aiRoutes);

  // Welcome route
  app.get('/', (req, res) => {
    res.json({
      message: '🥗 Welcome to NutriCoach.AI Backend API',
      version: '1.0.0',
      status: 'running',
      endpoints: {
        health: '/health',
        api_health: '/api/health',
        ai: '/api/ai',
        ai_test: '/api/ai/test'
      },
      documentation: 'Visit /api/ai/test for AI endpoint information'
    });
  });

  // 404 handler
  app.use('*', (req, res) => {
    res.status(404).json({
      error: 'Route not found',
      message: `${req.method} ${req.originalUrl} not found`,
      availableEndpoints: ['/', '/health', '/api/health', '/api/ai']
    });
  });

  // Error handling middleware
  app.use(errorHandler);

  console.log('🎧 Starting server...');
  
  // Start server
  app.listen(PORT, () => {
    logger.info(`🚀 NutriCoach.AI Backend API running on port ${PORT}`);
    logger.info(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
    logger.info(`📍 API Base URL: http://localhost:${PORT}`);
    logger.info(`🏥 Health Check: http://localhost:${PORT}/health`);
    logger.info(`🤖 AI Services: http://localhost:${PORT}/api/ai/test`);
    logger.info('✅ Server started successfully!');
    
    console.log('\n🎉 SUCCESS! Backend is now running!');
    console.log('📍 Main URL: http://localhost:' + PORT);
    console.log('🏥 Health: http://localhost:' + PORT + '/health');
    console.log('🤖 AI Test: http://localhost:' + PORT + '/api/ai/test');
  });

  // Graceful shutdown
  process.on('SIGTERM', () => {
    logger.info('SIGTERM received, shutting down gracefully');
    process.exit(0);
  });

  process.on('SIGINT', () => {
    logger.info('SIGINT received, shutting down gracefully');
    process.exit(0);
  });

  // Handle unhandled promise rejections
  process.on('unhandledRejection', (err) => {
    logger.error('Unhandled Promise Rejection:', err);
    console.error('Unhandled Promise Rejection:', err);
  });

  // Handle uncaught exceptions
  process.on('uncaughtException', (err) => {
    logger.error('Uncaught Exception:', err);
    console.error('Uncaught Exception:', err);
    process.exit(1);
  });

} catch (error) {
  console.error('❌ FATAL ERROR starting server:', error);
  console.error('Stack trace:', error.stack);
  process.exit(1);
} 