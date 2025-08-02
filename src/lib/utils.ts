import { type ClassValue, clsx } from 'clsx'

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs)
}

// Nutrition calculations
export function calculateBMI(weight: number, height: number): number {
  return Math.round((weight / Math.pow(height / 100, 2)) * 100) / 100
}

export function calculateBMR(weight: number, height: number, age: number, gender: 'male' | 'female'): number {
  if (gender === 'male') {
    return 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age)
  } else {
    return 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age)
  }
}

export function calculateTDEE(bmr: number, activityLevel: string): number {
  const activityMultipliers = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
    very_active: 1.9
  }
  return Math.round(bmr * (activityMultipliers[activityLevel as keyof typeof activityMultipliers] || 1.2))
}

export function calculateMacroTargets(calories: number, type: 'balanced' | 'low_carb' | 'high_protein' | 'keto' = 'balanced') {
  const macroRatios = {
    balanced: { protein: 0.3, carbs: 0.4, fat: 0.3 },
    low_carb: { protein: 0.35, carbs: 0.25, fat: 0.4 },
    high_protein: { protein: 0.4, carbs: 0.35, fat: 0.25 },
    keto: { protein: 0.25, carbs: 0.05, fat: 0.7 }
  }

  const ratios = macroRatios[type]
  return {
    protein: Math.round((calories * ratios.protein) / 4), // 4 calories per gram
    carbs: Math.round((calories * ratios.carbs) / 4), // 4 calories per gram
    fat: Math.round((calories * ratios.fat) / 9) // 9 calories per gram
  }
}

// Date utilities
export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

export function getWeekDates(startDate: Date = new Date()): Date[] {
  const dates = []
  const start = new Date(startDate)
  start.setDate(start.getDate() - start.getDay()) // Start from Sunday
  
  for (let i = 0; i < 7; i++) {
    const date = new Date(start)
    date.setDate(start.getDate() + i)
    dates.push(date)
  }
  
  return dates
}

export function isSameDay(date1: Date, date2: Date): boolean {
  return date1.toDateString() === date2.toDateString()
}

// Nutrition scoring
export function calculateNutritionScore(macros: {
  protein: number
  carbs: number
  fat: number
  fiber: number
  sugar: number
  sodium: number
}): number {
  let score = 100

  // Fiber bonus
  if (macros.fiber >= 5) score += 10
  else if (macros.fiber >= 3) score += 5

  // Sugar penalty
  if (macros.sugar > 25) score -= 20
  else if (macros.sugar > 15) score -= 10

  // Sodium penalty
  if (macros.sodium > 2300) score -= 15
  else if (macros.sodium > 1500) score -= 5

  // Protein bonus
  const proteinRatio = macros.protein / (macros.protein + macros.carbs + macros.fat)
  if (proteinRatio >= 0.3) score += 10
  else if (proteinRatio >= 0.2) score += 5

  return Math.max(0, Math.min(100, score))
}

// Format utilities
export function formatCalories(calories: number): string {
  return `${Math.round(calories)} cal`
}

export function formatMacro(value: number, unit: string = 'g'): string {
  return `${Math.round(value)}${unit}`
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(price)
}

// Validation utilities
export function validateEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export function validatePassword(password: string): {
  isValid: boolean
  errors: string[]
} {
  const errors = []
  
  if (password.length < 8) {
    errors.push('Password must be at least 8 characters long')
  }
  
  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter')
  }
  
  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter')
  }
  
  if (!/\d/.test(password)) {
    errors.push('Password must contain at least one number')
  }
  
  return {
    isValid: errors.length === 0,
    errors
  }
}

// Image utilities
export function getOptimizedImageUrl(url: string, width: number = 400, height: number = 300): string {
  // This would integrate with your image optimization service
  // For now, returning the original URL
  return url
}

// Local storage utilities
export function getStorageItem<T>(key: string): T | null {
  if (typeof window === 'undefined') return null
  
  try {
    const item = localStorage.getItem(key)
    return item ? JSON.parse(item) : null
  } catch {
    return null
  }
}

export function setStorageItem<T>(key: string, value: T): void {
  if (typeof window === 'undefined') return
  
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Handle storage errors silently
  }
}

export function removeStorageItem(key: string): void {
  if (typeof window === 'undefined') return
  localStorage.removeItem(key)
}

// Debounce utility
export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number
): (...args: Parameters<T>) => void {
  let timeout: NodeJS.Timeout
  
  return (...args: Parameters<T>) => {
    clearTimeout(timeout)
    timeout = setTimeout(() => func(...args), wait)
  }
} 