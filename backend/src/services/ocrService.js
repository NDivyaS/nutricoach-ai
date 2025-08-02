const vision = require('@google-cloud/vision');
const Tesseract = require('tesseract.js');
const sharp = require('sharp');
const logger = require('../utils/logger');

class OCRService {
  constructor() {
    // Initialize Google Vision client
    this.visionClient = new vision.ImageAnnotatorClient({
      keyFilename: process.env.GOOGLE_CLOUD_KEY_FILE,
      projectId: process.env.GOOGLE_CLOUD_PROJECT_ID
    });
  }

  /**
   * Extract text from nutrition label image
   */
  async extractTextFromImage(imageBuffer, method = 'google') {
    try {
      if (method === 'google' && process.env.GOOGLE_VISION_API_KEY) {
        return await this.extractWithGoogleVision(imageBuffer);
      } else {
        return await this.extractWithTesseract(imageBuffer);
      }
    } catch (error) {
      logger.error('Error extracting text from image:', error);
      throw error;
    }
  }

  /**
   * Extract text using Google Vision API
   */
  async extractWithGoogleVision(imageBuffer) {
    try {
      const [result] = await this.visionClient.textDetection({
        image: { content: imageBuffer }
      });

      const detections = result.textAnnotations;
      if (!detections || detections.length === 0) {
        throw new Error('No text detected in image');
      }

      const fullText = detections[0].description;
      const words = detections.slice(1).map(detection => ({
        text: detection.description,
        bounds: detection.boundingPoly.vertices,
        confidence: detection.confidence || 0.9
      }));

      logger.info('Successfully extracted text using Google Vision');
      return {
        fullText,
        words,
        confidence: 0.9
      };
    } catch (error) {
      logger.error('Google Vision OCR error:', error);
      throw error;
    }
  }

  /**
   * Extract text using Tesseract.js (fallback)
   */
  async extractWithTesseract(imageBuffer) {
    try {
      // Preprocess image for better OCR results
      const processedImage = await this.preprocessImage(imageBuffer);

      const { data } = await Tesseract.recognize(processedImage, 'eng', {
        logger: m => logger.debug(`Tesseract: ${m.status} (${m.progress})`)
      });

      const words = data.words
        .filter(word => word.confidence > 60)
        .map(word => ({
          text: word.text,
          bounds: word.bbox,
          confidence: word.confidence / 100
        }));

      logger.info('Successfully extracted text using Tesseract');
      return {
        fullText: data.text,
        words,
        confidence: data.confidence / 100
      };
    } catch (error) {
      logger.error('Tesseract OCR error:', error);
      throw error;
    }
  }

  /**
   * Preprocess image for better OCR results
   */
  async preprocessImage(imageBuffer) {
    try {
      return await sharp(imageBuffer)
        .resize(1200, null, { withoutEnlargement: true })
        .greyscale()
        .normalize()
        .sharpen()
        .toBuffer();
    } catch (error) {
      logger.error('Image preprocessing error:', error);
      return imageBuffer;
    }
  }

  /**
   * Parse nutrition facts from extracted text
   */
  parseNutritionFacts(extractedText) {
    try {
      const text = extractedText.fullText.toLowerCase();
      const nutritionData = {};

      // Common nutrition patterns
      const patterns = {
        calories: /calories[:\s]*(\d+)/i,
        servingSize: /serving size[:\s]*([^\n]+)/i,
        servingsPerContainer: /servings per container[:\s]*(\d+)/i,
        totalFat: /total fat[:\s]*(\d+(?:\.\d+)?)\s*g/i,
        saturatedFat: /saturated fat[:\s]*(\d+(?:\.\d+)?)\s*g/i,
        cholesterol: /cholesterol[:\s]*(\d+)\s*mg/i,
        sodium: /sodium[:\s]*(\d+)\s*mg/i,
        totalCarbohydrates: /total carbohydrate[s]?[:\s]*(\d+(?:\.\d+)?)\s*g/i,
        dietaryFiber: /dietary fiber[:\s]*(\d+(?:\.\d+)?)\s*g/i,
        totalSugars: /total sugars[:\s]*(\d+(?:\.\d+)?)\s*g/i,
        protein: /protein[:\s]*(\d+(?:\.\d+)?)\s*g/i,
        vitaminD: /vitamin d[:\s]*(\d+(?:\.\d+)?)\s*mcg/i,
        calcium: /calcium[:\s]*(\d+)\s*mg/i,
        iron: /iron[:\s]*(\d+(?:\.\d+)?)\s*mg/i,
        potassium: /potassium[:\s]*(\d+)\s*mg/i
      };

      // Extract nutrition values
      for (const [key, pattern] of Object.entries(patterns)) {
        const match = text.match(pattern);
        if (match) {
          if (key === 'servingSize') {
            nutritionData[key] = match[1].trim();
          } else {
            nutritionData[key] = parseFloat(match[1]);
          }
        }
      }

      // Extract ingredients list
      const ingredientsMatch = text.match(/ingredients[:\s]*([^.]+)/i);
      if (ingredientsMatch) {
        const ingredientsList = ingredientsMatch[1]
          .split(',')
          .map(ingredient => ingredient.trim())
          .filter(ingredient => ingredient.length > 0);
        nutritionData.ingredients = ingredientsList;
      }

      logger.info('Successfully parsed nutrition facts');
      return nutritionData;
    } catch (error) {
      logger.error('Error parsing nutrition facts:', error);
      throw error;
    }
  }

  /**
   * Validate and clean extracted nutrition data
   */
  validateNutritionData(nutritionData) {
    const cleaned = {};

    // Required fields
    const requiredFields = ['calories', 'servingSize'];
    const missingFields = requiredFields.filter(field => !nutritionData[field]);
    
    if (missingFields.length > 0) {
      logger.warn(`Missing required nutrition fields: ${missingFields.join(', ')}`);
    }

    // Numeric fields with validation
    const numericFields = {
      calories: { min: 0, max: 5000 },
      totalFat: { min: 0, max: 200 },
      saturatedFat: { min: 0, max: 100 },
      cholesterol: { min: 0, max: 1000 },
      sodium: { min: 0, max: 10000 },
      totalCarbohydrates: { min: 0, max: 300 },
      dietaryFiber: { min: 0, max: 100 },
      totalSugars: { min: 0, max: 200 },
      protein: { min: 0, max: 200 }
    };

    for (const [field, limits] of Object.entries(numericFields)) {
      const value = nutritionData[field];
      if (typeof value === 'number' && value >= limits.min && value <= limits.max) {
        cleaned[field] = Math.round(value * 100) / 100; // Round to 2 decimal places
      }
    }

    // String fields
    const stringFields = ['servingSize'];
    for (const field of stringFields) {
      if (nutritionData[field] && typeof nutritionData[field] === 'string') {
        cleaned[field] = nutritionData[field];
      }
    }

    // Arrays
    if (Array.isArray(nutritionData.ingredients)) {
      cleaned.ingredients = nutritionData.ingredients
        .filter(ingredient => typeof ingredient === 'string' && ingredient.length > 0)
        .slice(0, 50); // Limit to 50 ingredients
    }

    logger.info('Validated and cleaned nutrition data');
    return cleaned;
  }

  /**
   * Complete nutrition label scanning process
   */
  async scanNutritionLabel(imageBuffer) {
    try {
      // Extract text from image
      const extractedText = await this.extractTextFromImage(imageBuffer);
      
      // Parse nutrition facts
      const nutritionData = this.parseNutritionFacts(extractedText);
      
      // Validate and clean data
      const cleanedData = this.validateNutritionData(nutritionData);
      
      return {
        extractedText: extractedText.fullText,
        nutritionData: cleanedData,
        confidence: extractedText.confidence,
        processedAt: new Date().toISOString()
      };
    } catch (error) {
      logger.error('Error scanning nutrition label:', error);
      throw error;
    }
  }
}

module.exports = new OCRService(); 