const redis = require('redis');
const logger = require('../utils/logger');

let client = null;

// Redis configuration
const redisConfig = {
  url: process.env.REDIS_URL || 'redis://localhost:6379',
  socket: {
    reconnectStrategy: (retries) => {
      if (retries > 10) {
        logger.error('Redis connection failed after 10 retries');
        return false;
      }
      return Math.min(retries * 50, 500);
    }
  },
  retryDelayOnFailover: 100,
  maxRetriesPerRequest: 3
};

// Create Redis client
async function connectRedis() {
  try {
    if (!client) {
      client = redis.createClient(redisConfig);

      client.on('error', (err) => {
        logger.error('Redis Client Error:', err);
      });

      client.on('connect', () => {
        logger.info('Redis client connected');
      });

      client.on('reconnecting', () => {
        logger.info('Redis client reconnecting');
      });

      client.on('ready', () => {
        logger.info('Redis client ready');
      });

      await client.connect();
    }
    
    return client;
  } catch (error) {
    logger.error('Redis connection failed:', error);
    throw error;
  }
}

// Get Redis client
function getRedisClient() {
  if (!client) {
    throw new Error('Redis client not initialized. Call connectRedis() first.');
  }
  return client;
}

// Cache helper functions
async function setCache(key, value, expiration = 3600) {
  try {
    const redis = getRedisClient();
    await redis.setEx(key, expiration, JSON.stringify(value));
  } catch (error) {
    logger.error('Redis set error:', error);
  }
}

async function getCache(key) {
  try {
    const redis = getRedisClient();
    const value = await redis.get(key);
    return value ? JSON.parse(value) : null;
  } catch (error) {
    logger.error('Redis get error:', error);
    return null;
  }
}

async function deleteCache(key) {
  try {
    const redis = getRedisClient();
    await redis.del(key);
  } catch (error) {
    logger.error('Redis delete error:', error);
  }
}

async function flushCache() {
  try {
    const redis = getRedisClient();
    await redis.flushAll();
    logger.info('Redis cache flushed');
  } catch (error) {
    logger.error('Redis flush error:', error);
  }
}

// Graceful shutdown
async function closeRedis() {
  try {
    if (client) {
      await client.quit();
      client = null;
      logger.info('Redis connection closed');
    }
  } catch (error) {
    logger.error('Error closing Redis connection:', error);
  }
}

module.exports = {
  connectRedis,
  getRedisClient,
  setCache,
  getCache,
  deleteCache,
  flushCache,
  closeRedis
}; 