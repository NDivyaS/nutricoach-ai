const OpenAI = require('openai');
const logger = require('../utils/logger');

// Initialize OpenAI client with proper error handling
let openai = null;
try {
  if (process.env.OPENAI_API_KEY) {
    openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
    });
    console.log('✅ OpenAI client initialized successfully');
  } else {
    console.log('⚠️ OPENAI_API_KEY not found - using mock responses');
  }
} catch (error) {
  console.log('⚠️ Failed to initialize OpenAI client - using mock responses');
  console.log('Error:', error.message);
}

class AIService {
  /**
   * Generate personalized meal plan using AI
   */
  async generateMealPlan(userProfile, preferences = {}) {
    try {
      // For demo purposes, return a mock response if no OpenAI client
      if (!openai) {
        console.log('🤖 Using mock meal plan (OpenAI not available)');
        return this.getMockMealPlan(userProfile, preferences);
      }

      const prompt = this.buildMealPlanPrompt(userProfile, preferences);
      
      const completion = await openai.chat.completions.create({
        model: process.env.OPENAI_MODEL || 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are a professional nutritionist and meal planning expert. Generate detailed, personalized meal plans with accurate nutritional information. Always respond with valid JSON.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 2000
      });

      let mealPlan;
      try {
        mealPlan = JSON.parse(completion.choices[0].message.content);
      } catch (parseError) {
        logger.warn('Failed to parse AI response, using mock data');
        mealPlan = this.getMockMealPlan(userProfile, preferences);
      }
      
      logger.info('Generated meal plan via OpenAI');
      return mealPlan;
    } catch (error) {
      logger.error('Error generating meal plan:', error);
      // Return mock data on error
      return this.getMockMealPlan(userProfile, preferences);
    }
  }

  /**
   * Analyze nutrition label and provide health insights
   */
  async analyzeNutritionLabel(nutritionData) {
    try {
      if (!openai) {
        console.log('🤖 Using mock nutrition analysis (OpenAI not available)');
        return this.getMockNutritionAnalysis(nutritionData);
      }

      const prompt = `
        Analyze the following nutrition information and provide a comprehensive health assessment:
        
        ${JSON.stringify(nutritionData, null, 2)}
        
        Please provide:
        1. Overall health score (1-10)
        2. Positive nutritional aspects
        3. Areas of concern
        4. Recommendations for improvement
        5. Healthier alternative suggestions
        
        Format your response as JSON with the following structure:
        {
          "healthScore": number,
          "positiveAspects": [string],
          "concerns": [string],
          "recommendations": [string],
          "alternatives": [string]
        }
      `;

      const completion = await openai.chat.completions.create({
        model: process.env.OPENAI_MODEL || 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are a nutrition expert specializing in food label analysis and health assessment. Always respond with valid JSON.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.3,
        max_tokens: 1000
      });

      let analysis;
      try {
        analysis = JSON.parse(completion.choices[0].message.content);
      } catch (parseError) {
        analysis = this.getMockNutritionAnalysis(nutritionData);
      }

      logger.info('Analyzed nutrition label via OpenAI');
      return analysis;
    } catch (error) {
      logger.error('Error analyzing nutrition label:', error);
      return this.getMockNutritionAnalysis(nutritionData);
    }
  }

  /**
   * Answer nutrition-related questions
   */
  async answerNutritionQuestion(question, userContext = {}) {
    try {
      if (!openai) {
        console.log('🤖 Using mock answer (OpenAI not available)');
        return `Thank you for your question: "${question}". This is a demo response. To get real AI-powered nutrition advice, please configure your OpenAI API key.`;
      }

      const prompt = `
        User Question: ${question}
        
        User Context: ${JSON.stringify(userContext, null, 2)}
        
        Please provide a helpful, accurate, and personalized answer to this nutrition question.
        Consider the user's context (health goals, dietary restrictions, etc.) in your response.
        Keep the answer concise but informative.
      `;

      const completion = await openai.chat.completions.create({
        model: process.env.OPENAI_MODEL || 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are a certified nutritionist and health coach. Provide evidence-based nutrition advice that is personalized, safe, and actionable.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.5,
        max_tokens: 800
      });

      const answer = completion.choices[0].message.content;
      logger.info('Answered nutrition question via OpenAI');
      return answer;
    } catch (error) {
      logger.error('Error answering nutrition question:', error);
      return `I apologize, but I'm having trouble processing your question right now. This could be due to API configuration issues. Please try again later.`;
    }
  }

  /**
   * Suggest food alternatives based on dietary restrictions
   */
  async suggestFoodAlternatives(food, restrictions = [], healthGoals = []) {
    try {
      if (!openai) {
        console.log('🤖 Using mock food alternatives (OpenAI not available)');
        return this.getMockFoodAlternatives(food);
      }

      const prompt = `
        Suggest healthier alternatives for: ${food}
        
        Dietary Restrictions: ${restrictions.join(', ') || 'None'}
        Health Goals: ${healthGoals.join(', ') || 'General health'}
        
        Please provide 5 alternative foods that:
        1. Meet the dietary restrictions
        2. Support the health goals
        3. Have similar taste/texture profiles
        4. Are easily accessible
        
        Format as JSON array of objects with: name, reason, nutritionBenefits
      `;

      const completion = await openai.chat.completions.create({
        model: process.env.OPENAI_MODEL || 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are a nutrition expert specializing in food substitutions and dietary planning. Always respond with valid JSON.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.6,
        max_tokens: 800
      });

      let alternatives;
      try {
        alternatives = JSON.parse(completion.choices[0].message.content);
      } catch (parseError) {
        alternatives = this.getMockFoodAlternatives(food);
      }

      logger.info('Generated food alternatives via OpenAI');
      return alternatives;
    } catch (error) {
      logger.error('Error suggesting food alternatives:', error);
      return this.getMockFoodAlternatives(food);
    }
  }

  /**
   * Build meal plan prompt based on user profile
   */
  buildMealPlanPrompt(userProfile, preferences) {
    const {
      age,
      gender,
      height,
      weight,
      activityLevel,
      healthGoals = [],
      dietaryRestrictions = [],
      allergies = [],
      targetCalories
    } = userProfile;

    const {
      duration = 7,
      mealsPerDay = 3,
      budget = 'moderate',
      cuisinePreferences = [],
      avoidFoods = []
    } = preferences;

    return `
      Create a ${duration}-day personalized meal plan for a ${age}-year-old ${gender}.
      
      Physical Stats:
      - Height: ${height}cm
      - Weight: ${weight}kg
      - Activity Level: ${activityLevel}
      - Target Calories: ${targetCalories || 'calculate based on stats'}
      
      Health Goals: ${healthGoals.map(g => g.type || g).join(', ')}
      
      Dietary Requirements:
      - Restrictions: ${dietaryRestrictions.map(d => d.type || d).join(', ')}
      - Allergies: ${allergies.join(', ')}
      - Avoid: ${avoidFoods.join(', ')}
      
      Preferences:
      - Meals per day: ${mealsPerDay}
      - Budget: ${budget}
      - Cuisine preferences: ${cuisinePreferences.join(', ')}
      
      Please provide a detailed meal plan in JSON format with:
      {
        "totalCalories": number,
        "macroBreakdown": { "protein": number, "carbs": number, "fat": number },
        "days": [
          {
            "day": number,
            "meals": [
              {
                "type": "breakfast/lunch/dinner/snack",
                "name": string,
                "ingredients": [string],
                "calories": number,
                "macros": { "protein": number, "carbs": number, "fat": number },
                "prepTime": number,
                "difficulty": "easy/medium/hard"
              }
            ]
          }
        ],
        "shoppingList": [
          {
            "item": string,
            "quantity": string,
            "category": string
          }
        ]
      }
    `;
  }

  // Mock data methods for demo purposes
  getMockMealPlan(userProfile, preferences) {
    return {
      totalCalories: 2000,
      macroBreakdown: { protein: 150, carbs: 200, fat: 67 },
      days: [
        {
          day: 1,
          meals: [
            {
              type: "breakfast",
              name: "Protein Oatmeal Bowl",
              ingredients: ["Oats", "Greek yogurt", "Berries", "Almonds"],
              calories: 350,
              macros: { protein: 20, carbs: 45, fat: 8 },
              prepTime: 10,
              difficulty: "easy"
            },
            {
              type: "lunch",
              name: "Grilled Chicken Salad",
              ingredients: ["Chicken breast", "Mixed greens", "Avocado", "Olive oil"],
              calories: 450,
              macros: { protein: 35, carbs: 15, fat: 25 },
              prepTime: 15,
              difficulty: "easy"
            },
            {
              type: "dinner",
              name: "Salmon with Quinoa",
              ingredients: ["Salmon fillet", "Quinoa", "Broccoli", "Lemon"],
              calories: 500,
              macros: { protein: 40, carbs: 35, fat: 20 },
              prepTime: 25,
              difficulty: "medium"
            }
          ]
        }
      ],
      shoppingList: [
        { item: "Oats", quantity: "1 container", category: "grains" },
        { item: "Greek yogurt", quantity: "1 large container", category: "dairy" },
        { item: "Chicken breast", quantity: "2 lbs", category: "protein" }
      ]
    };
  }

  getMockNutritionAnalysis(nutritionData) {
    return {
      healthScore: 7,
      positiveAspects: ["Good protein content", "Contains fiber"],
      concerns: ["High sodium levels", "Added sugars present"],
      recommendations: ["Consider low-sodium alternatives", "Look for products with less added sugar"],
      alternatives: ["Whole grain options", "Organic varieties", "Homemade versions"]
    };
  }

  getMockFoodAlternatives(food) {
    return [
      {
        name: `Organic ${food}`,
        reason: "Fewer pesticides and chemicals",
        nutritionBenefits: "Higher nutrient density"
      },
      {
        name: `Whole grain version of ${food}`,
        reason: "More fiber and nutrients",
        nutritionBenefits: "Better digestive health"
      }
    ];
  }
}

module.exports = new AIService(); 