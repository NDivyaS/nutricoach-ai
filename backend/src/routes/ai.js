const express = require('express');
const router = express.Router();
const aiService = require('../services/aiService');
const { catchAsync } = require('../middleware/errorHandler');

// Generate meal plan
router.post('/meal-plan', catchAsync(async (req, res) => {
  const { userProfile, preferences } = req.body;

  if (!userProfile) {
    return res.status(400).json({
      error: 'User profile is required',
      message: 'Please provide user profile information for meal planning'
    });
  }

  const mealPlan = await aiService.generateMealPlan(userProfile, preferences);

  res.json({
    success: true,
    data: mealPlan,
    message: 'Meal plan generated successfully'
  });
}));

// Analyze nutrition
router.post('/analyze', catchAsync(async (req, res) => {
  const { nutritionData } = req.body;

  if (!nutritionData) {
    return res.status(400).json({
      error: 'Nutrition data is required',
      message: 'Please provide nutrition information for analysis'
    });
  }

  const analysis = await aiService.analyzeNutritionLabel(nutritionData);

  res.json({
    success: true,
    data: analysis,
    message: 'Nutrition analysis completed successfully'
  });
}));

// Answer nutrition questions
router.post('/ask', catchAsync(async (req, res) => {
  const { question, userContext } = req.body;

  if (!question) {
    return res.status(400).json({
      error: 'Question is required',
      message: 'Please provide a nutrition question'
    });
  }

  const answer = await aiService.answerNutritionQuestion(question, userContext);

  res.json({
    success: true,
    data: { answer },
    message: 'Question answered successfully'
  });
}));

// Get food alternatives
router.post('/alternatives', catchAsync(async (req, res) => {
  const { food, restrictions, healthGoals } = req.body;

  if (!food) {
    return res.status(400).json({
      error: 'Food item is required',
      message: 'Please specify a food item for alternatives'
    });
  }

  const alternatives = await aiService.suggestFoodAlternatives(food, restrictions, healthGoals);

  res.json({
    success: true,
    data: alternatives,
    message: 'Food alternatives generated successfully'
  });
}));

// Test AI service
router.get('/test', catchAsync(async (req, res) => {
  res.json({
    success: true,
    message: 'AI service is working!',
    endpoints: {
      'POST /meal-plan': 'Generate personalized meal plans',
      'POST /analyze': 'Analyze nutrition labels',
      'POST /ask': 'Ask nutrition questions',
      'POST /alternatives': 'Get food alternatives'
    },
    sampleRequest: {
      userProfile: {
        age: 30,
        gender: 'male',
        height: 175,
        weight: 70,
        activityLevel: 'moderate',
        healthGoals: [{ type: 'weight_loss' }],
        dietaryRestrictions: [],
        allergies: []
      },
      preferences: {
        duration: 7,
        mealsPerDay: 3,
        budget: 'moderate'
      }
    }
  });
}));

module.exports = router; 