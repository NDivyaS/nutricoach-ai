const express = require('express');
const router = express.Router();

// Health check with detailed system info
router.get('/', (req, res) => {
  const healthcheck = {
    uptime: process.uptime(),
    message: 'OK',
    timestamp: Date.now(),
    environment: process.env.NODE_ENV || 'development',
    version: '1.0.0',
    memory: process.memoryUsage(),
    platform: process.platform,
    nodeVersion: process.version,
    services: {
      api: 'healthy',
      ai: process.env.OPENAI_API_KEY ? 'configured' : 'not configured'
    }
  };

  try {
    res.status(200).json(healthcheck);
  } catch (error) {
    healthcheck.message = error;
    res.status(503).json(healthcheck);
  }
});

// Detailed status endpoint
router.get('/status', (req, res) => {
  res.json({
    api: 'NutriCoach.AI Backend',
    status: 'running',
    uptime: `${Math.floor(process.uptime())} seconds`,
    timestamp: new Date().toISOString(),
    endpoints: {
      health: '/api/health',
      ai: '/api/ai',
      'meal-planning': '/api/ai/meal-plan',
      'nutrition-analysis': '/api/ai/analyze'
    },
    features: [
      'AI Meal Planning',
      'Nutrition Analysis', 
      'Health Recommendations',
      'Food Alternatives'
    ]
  });
});

module.exports = router; 