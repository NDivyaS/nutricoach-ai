// User and Profile Types
export interface User {
  id: string
  email: string
  name: string
  profile?: UserProfile
  createdAt: Date
  updatedAt: Date
}

export interface UserProfile {
  id: string
  userId: string
  age: number
  gender: 'male' | 'female' | 'other'
  height: number // in cm
  weight: number // in kg
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'very_active'
  healthGoals: HealthGoal[]
  dietaryRestrictions: DietaryRestriction[]
  allergies: string[]
  medicalConditions: string[]
  targetCalories?: number
  targetProtein?: number
  targetCarbs?: number
  targetFat?: number
  createdAt: Date
  updatedAt: Date
}

export interface HealthGoal {
  id: string
  type: 'weight_loss' | 'weight_gain' | 'muscle_gain' | 'maintenance' | 'disease_management'
  target?: number
  timeframe?: number // in weeks
  priority: 'low' | 'medium' | 'high'
}

export interface DietaryRestriction {
  id: string
  type: 'vegetarian' | 'vegan' | 'keto' | 'paleo' | 'mediterranean' | 'low_carb' | 'low_fat' | 'gluten_free' | 'dairy_free'
  strictness: 'flexible' | 'moderate' | 'strict'
}

// Nutrition and Food Types
export interface Food {
  id: string
  name: string
  brand?: string
  servingSize: number
  servingUnit: string
  calories: number
  macros: Macronutrients
  micros: Micronutrients
  ingredients?: string[]
  barcode?: string
  image?: string
  category: FoodCategory
  verified: boolean
}

export interface Macronutrients {
  protein: number // in grams
  carbohydrates: number // in grams
  fat: number // in grams
  fiber: number // in grams
  sugar: number // in grams
  sodium: number // in mg
}

export interface Micronutrients {
  vitaminA?: number
  vitaminC?: number
  vitaminD?: number
  calcium?: number
  iron?: number
  potassium?: number
  magnesium?: number
  [key: string]: number | undefined
}

export type FoodCategory = 
  | 'fruits'
  | 'vegetables' 
  | 'grains'
  | 'protein'
  | 'dairy'
  | 'fats'
  | 'beverages'
  | 'snacks'
  | 'prepared_foods'
  | 'condiments'

// Meal Planning Types
export interface MealPlan {
  id: string
  userId: string
  name: string
  startDate: Date
  endDate: Date
  meals: Meal[]
  totalCalories: number
  totalMacros: Macronutrients
  groceryList?: GroceryItem[]
  createdAt: Date
  updatedAt: Date
}

export interface Meal {
  id: string
  type: 'breakfast' | 'lunch' | 'dinner' | 'snack'
  name: string
  date: Date
  foods: MealFood[]
  totalCalories: number
  totalMacros: Macronutrients
  recipe?: Recipe
}

export interface MealFood {
  foodId: string
  food: Food
  quantity: number
  unit: string
  calories: number
  macros: Macronutrients
}

export interface Recipe {
  id: string
  name: string
  description: string
  instructions: string[]
  ingredients: RecipeIngredient[]
  prepTime: number // in minutes
  cookTime: number // in minutes
  servings: number
  difficulty: 'easy' | 'medium' | 'hard'
  cuisine?: string
  image?: string
  nutrition: Macronutrients
  calories: number
}

export interface RecipeIngredient {
  foodId: string
  food: Food
  quantity: number
  unit: string
  notes?: string
}

// Grocery and Shopping Types
export interface GroceryItem {
  id: string
  foodId: string
  food: Food
  quantity: number
  unit: string
  category: FoodCategory
  purchased: boolean
  estimatedPrice?: number
  store?: string
}

export interface GroceryList {
  id: string
  userId: string
  name: string
  items: GroceryItem[]
  totalEstimatedCost?: number
  status: 'active' | 'completed' | 'archived'
  createdAt: Date
  updatedAt: Date
}

// Scanning and Analysis Types
export interface ScanResult {
  id: string
  type: 'nutrition_label' | 'barcode' | 'receipt'
  image: string
  extractedData: any
  analyzedNutrition?: Food
  healthImpact?: HealthImpactAnalysis
  alternatives?: Food[]
  createdAt: Date
}

export interface HealthImpactAnalysis {
  overallScore: number // 1-10 scale
  positiveAspects: string[]
  concerningAspects: string[]
  recommendations: string[]
  alternativesSuggested: boolean
}

// Chat and AI Types
export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  type: 'text' | 'nutrition_query' | 'meal_suggestion' | 'health_advice'
  metadata?: {
    foods?: Food[]
    recipes?: Recipe[]
    nutritionData?: any
  }
  timestamp: Date
}

export interface ChatSession {
  id: string
  userId: string
  title: string
  messages: ChatMessage[]
  context: 'general' | 'meal_planning' | 'nutrition_analysis' | 'grocery_shopping'
  createdAt: Date
  updatedAt: Date
}

// Progress Tracking Types
export interface ProgressEntry {
  id: string
  userId: string
  date: Date
  weight?: number
  bodyFat?: number
  measurements?: BodyMeasurements
  mood?: MoodRating
  energyLevel?: number // 1-10 scale
  notes?: string
}

export interface BodyMeasurements {
  chest?: number
  waist?: number
  hips?: number
  arms?: number
  thighs?: number
  neck?: number
}

export type MoodRating = 'very_low' | 'low' | 'neutral' | 'good' | 'excellent'

// API Response Types
export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
  hasMore: boolean
}

// Form Types
export interface OnboardingFormData {
  personalInfo: {
    age: number
    gender: 'male' | 'female' | 'other'
    height: number
    weight: number
    activityLevel: string
  }
  healthGoals: HealthGoal[]
  dietaryPreferences: {
    restrictions: DietaryRestriction[]
    allergies: string[]
    dislikedFoods: string[]
  }
  medicalInfo: {
    conditions: string[]
    medications: string[]
    doctorApproved: boolean
  }
} 