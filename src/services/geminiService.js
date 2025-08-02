/**
 * Google Gemini AI Service - Lernzwecke
 * 
 * Dieser Service zeigt:
 * 1. API Integration mit Google Gemini
 * 2. Async/Await für API Calls
 * 3. Error Handling
 * 4. Umgebungsvariablen verwenden
 * 5. Moderne JavaScript Module
 * 6. Mehrsprachige Unterstützung
 */

import { GoogleGenerativeAI } from '@google/generative-ai';

// Klasse für Gemini AI Service
class GeminiService {
  constructor() {
    // API Key aus Umgebungsvariablen laden
    this.apiKey = import.meta.env.VITE_GEMINI_API_KEY;
    
    if (!this.apiKey) {
      console.error('❌ VITE_GEMINI_API_KEY ist nicht in .env definiert!');
      throw new Error('API Key fehlt. Bitte fügen Sie VITE_GEMINI_API_KEY in .env hinzu.');
    }
    
    // Google Generative AI initialisieren
    this.genAI = new GoogleGenerativeAI(this.apiKey);
    this.model = this.genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
  }

  /**
   * Sprachspezifische Prompts für verschiedene Sprachen
   * @param {string} foodName - Name des Essens
   * @param {string} language - Sprache (de, en, fa)
   * @returns {string} Sprachspezifischer Prompt
   */
  getLanguagePrompt(foodName, language) {
    const prompts = {
      de: `
        Gib mir 10 beste und beliebteste Rezepte für "${foodName}".
        
        Formatiere die Antwort als JSON Array mit folgender Struktur:
        [
          {
            "title": "Rezept Titel",
            "description": "Kurze Beschreibung (max 100 Zeichen)",
            "ingredients": ["Zutat 1", "Zutat 2", "Zutat 3"],
            "instructions": ["Schritt 1", "Schritt 2", "Schritt 3"],
            "prepTime": "Zubereitungszeit (z.B. 30 Minuten)",
            "difficulty": "Einfach/Mittel/Schwer",
            "servings": "Anzahl Portionen",
            "nutrition": {
              "calories": 450,
              "protein": 25,
              "carbs": 35,
              "fat": 18,
              "fiber": 6
            }
          }
        ]
        
        Wichtige Regeln:
        - Antwort NUR als valides JSON Array
        - Keine zusätzlichen Texte oder Erklärungen
        - Deutsche Sprache
        - Realistische und beliebte Rezepte
        - Genaue Zutatenlisten
        - Klare Schritt-für-Schritt Anweisungen
        - Nährwerte pro Portion berechnen (Kalorien, Protein in g, Kohlenhydrate in g, Fett in g, Ballaststoffe in g)
        - Realistische Nährwertangaben basierend auf den Zutaten
      `,
      
      en: `
        Give me 10 best and most popular recipes for "${foodName}".
        
        Format the response as JSON Array with the following structure:
        [
          {
            "title": "Recipe Title",
            "description": "Brief description (max 100 characters)",
            "ingredients": ["Ingredient 1", "Ingredient 2", "Ingredient 3"],
            "instructions": ["Step 1", "Step 2", "Step 3"],
            "prepTime": "Preparation time (e.g. 30 minutes)",
            "difficulty": "Easy/Medium/Hard",
            "servings": "Number of servings",
            "nutrition": {
              "calories": 450,
              "protein": 25,
              "carbs": 35,
              "fat": 18,
              "fiber": 6
            }
          }
        ]
        
        Important rules:
        - Response ONLY as valid JSON Array
        - No additional text or explanations
        - English language
        - Realistic and popular recipes
        - Accurate ingredient lists
        - Clear step-by-step instructions
        - Calculate nutrition per serving (calories, protein in g, carbs in g, fat in g, fiber in g)
        - Realistic nutrition values based on ingredients
      `,
      
      fa: `
        10 بهترین و محبوب‌ترین دستور العمل برای "${foodName}" به من بده.
        
        پاسخ را به صورت JSON Array با ساختار زیر فرمت کن:
        [
          {
            "title": "عنوان دستور العمل",
            "description": "توضیح کوتاه (حداکثر 100 کاراکتر)",
            "ingredients": ["ماده اول", "ماده دوم", "ماده سوم"],
            "instructions": ["مرحله 1", "مرحله 2", "مرحله 3"],
            "prepTime": "زمان آماده سازی (مثال: 30 دقیقه)",
            "difficulty": "آسان/متوسط/سخت",
            "servings": "تعداد سرو",
            "nutrition": {
              "calories": 450,
              "protein": 25,
              "carbs": 35,
              "fat": 18,
              "fiber": 6
            }
          }
        ]
        
        قوانین مهم:
        - پاسخ فقط به صورت JSON Array معتبر
        - بدون متن یا توضیحات اضافی
        - زبان فارسی
        - دستور العمل‌های واقعی و محبوب
        - فهرست دقیق مواد
        - دستورالعمل‌های گام به گام واضح
        - محاسبه ارزش غذایی در هر سرو (کالری، پروتئین به گرم، کربوهیدرات به گرم، چربی به گرم، فیبر به گرم)
        - مقادیر غذایی واقعی بر اساس مواد
      `
    };
    
    return prompts[language] || prompts.de;
  }

  /**
   * Holt 10 beste Rezepte für ein gegebenes Essen in der gewählten Sprache
   * @param {string} foodName - Name des Essens/Kuchens
   * @param {string} language - Sprache (de, en, fa) - Standard: de
   * @returns {Promise<Array>} Array mit 10 Rezepten
   */
  async getRecipes(foodName, language = 'de') {
    try {
      // Validierung der Eingabe
      if (!foodName || foodName.trim().length === 0) {
        const errorMessages = {
          de: 'Bitte geben Sie einen Essen-Namen ein.',
          en: 'Please enter a food name.',
          fa: 'لطفاً نام غذا را وارد کنید.'
        };
        throw new Error(errorMessages[language] || errorMessages.de);
      }

      // Sprachspezifischen Prompt erstellen
      const prompt = this.getLanguagePrompt(foodName, language);

      console.log(`🔍 Suche Rezepte für: ${foodName} (${language})`);

      // API Call an Gemini
      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      console.log('📨 Rohe Antwort von Gemini:', text);

      // JSON parsen
      try {
        // Eventuelle Markdown-Formatierung entfernen
        const cleanText = text.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
        const recipes = JSON.parse(cleanText);
        
        // Validierung der Antwort
        if (!Array.isArray(recipes) || recipes.length === 0) {
          const errorMessages = {
            de: 'Keine gültigen Rezepte erhalten.',
            en: 'No valid recipes received.',
            fa: 'هیچ دستور العمل معتبری دریافت نشد.'
          };
          throw new Error(errorMessages[language] || errorMessages.de);
        }

        // Rezepte validieren und formatieren
        const validatedRecipes = recipes.slice(0, 10).map((recipe, index) => {
          const defaultValues = {
            de: {
              title: 'Unbekanntes Rezept',
              description: 'Keine Beschreibung verfügbar',
              prepTime: 'Unbekannt',
              difficulty: 'Mittel',
              servings: '4 Portionen'
            },
            en: {
              title: 'Unknown Recipe',
              description: 'No description available',
              prepTime: 'Unknown',
              difficulty: 'Medium',
              servings: '4 servings'
            },
            fa: {
              title: 'دستور العمل نامشخص',
              description: 'توضیحی در دسترس نیست',
              prepTime: 'نامشخص',
              difficulty: 'متوسط',
              servings: '4 سرو'
            }
          };

          const defaults = defaultValues[language] || defaultValues.de;

          return {
            id: index + 1,
            title: recipe.title || defaults.title,
            description: recipe.description || defaults.description,
            ingredients: Array.isArray(recipe.ingredients) ? recipe.ingredients : [],
            instructions: Array.isArray(recipe.instructions) ? recipe.instructions : [],
            prepTime: recipe.prepTime || defaults.prepTime,
            difficulty: recipe.difficulty || defaults.difficulty,
            servings: recipe.servings || defaults.servings,
            nutrition: {
              calories: recipe.nutrition?.calories || 0,
              protein: recipe.nutrition?.protein || 0,
              carbs: recipe.nutrition?.carbs || 0,
              fat: recipe.nutrition?.fat || 0,
              fiber: recipe.nutrition?.fiber || 0
            },
            language: language // Sprache für spätere Verwendung speichern
          };
        });

        console.log('✅ Erfolgreich', validatedRecipes.length, `Rezepte erhalten (${language})`);
        return validatedRecipes;

      } catch (parseError) {
        console.error('❌ JSON Parse Error:', parseError);
        const errorMessages = {
          de: 'Fehler beim Verarbeiten der Rezepte. Bitte versuchen Sie es erneut.',
          en: 'Error processing recipes. Please try again.',
          fa: 'خطا در پردازش دستور العمل‌ها. لطفاً دوباره امتحان کنید.'
        };
        throw new Error(errorMessages[language] || errorMessages.de);
      }

    } catch (error) {
      console.error('❌ Gemini Service Error:', error);
      
      // Spezifische Fehlermeldungen in der gewählten Sprache
      const errorMessages = {
        de: {
          api_key: 'API Schlüssel Problem. Bitte überprüfen Sie Ihre .env Datei.',
          quota: 'API Limit erreicht. Bitte versuchen Sie es später erneut.',
          network: 'Netzwerkfehler. Bitte überprüfen Sie Ihre Internetverbindung.',
          default: 'Unbekannter Fehler beim Laden der Rezepte.'
        },
        en: {
          api_key: 'API key problem. Please check your .env file.',
          quota: 'API limit reached. Please try again later.',
          network: 'Network error. Please check your internet connection.',
          default: 'Unknown error loading recipes.'
        },
        fa: {
          api_key: 'مشکل کلید API. لطفاً فایل .env خود را بررسی کنید.',
          quota: 'به حد API رسیده‌اید. لطفاً بعداً دوباره امتحان کنید.',
          network: 'خطای شبکه. لطفاً اتصال اینترنت خود را بررسی کنید.',
          default: 'خطای نامشخص در بارگذاری دستور العمل‌ها.'
        }
      };

      const messages = errorMessages[language] || errorMessages.de;
      
      if (error.message.includes('API_KEY')) {
        throw new Error(messages.api_key);
      } else if (error.message.includes('quota')) {
        throw new Error(messages.quota);
      } else if (error.message.includes('network')) {
        throw new Error(messages.network);
      } else {
        throw new Error(error.message || messages.default);
      }
    }
  }

  /**
   * Testet die API Verbindung
   * @returns {Promise<boolean>} true wenn API funktioniert
   */
  async testConnection() {
    try {
      const result = await this.model.generateContent('Sage nur "Hallo" zurück.');
      const response = await result.response;
      const text = response.text();
      
      console.log('🔄 API Test Response:', text);
      return text.toLowerCase().includes('hallo');
    } catch (error) {
      console.error('❌ API Test fehlgeschlagen:', error);
      return false;
    }
  }

  /**
   * Hilfsfunktion: Verfügbare Sprachen abrufen
   * @returns {Array} Array mit verfügbaren Sprachen
   */
  getAvailableLanguages() {
    return [
      { code: 'de', name: 'Deutsch', nativeName: 'Deutsch' },
      { code: 'en', name: 'English', nativeName: 'English' },
      { code: 'fa', name: 'Persisch', nativeName: 'فارسی' }
    ];
  }
}

// Singleton Instance exportieren
const geminiService = new GeminiService();
export default geminiService; 