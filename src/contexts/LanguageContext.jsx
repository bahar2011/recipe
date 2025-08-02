import React, { createContext, useContext, useState, useEffect } from 'react';

/**
 * Language Context für globales Sprach-Management
 * 
 * Bietet:
 * - Zentrale Verwaltung der gewählten Sprache
 * - Persistierung in LocalStorage
 * - Übersetzungsfunktionen
 * - Sprachspezifische Konfiguration
 */

// Verfügbare Sprachen
const AVAILABLE_LANGUAGES = [
  {
    code: 'fa',
    name: 'Persisch',
    nativeName: 'فارسی',
    dir: 'rtl'
  },
  {
    code: 'de',
    name: 'Deutsch',
    nativeName: 'Deutsch',
    dir: 'ltr'
  },
  {
    code: 'en',
    name: 'English',
    nativeName: 'English',
    dir: 'ltr'
  }
];

// Übersetzungs-Dictionary
const TRANSLATIONS = {
  de: {
    // App-weite Übersetzungen
    app: {
      title: 'MeinApp - Rezept Finder',
      description: 'Finde die besten Rezepte mit KI',
      loading: 'Lädt...',
      error: 'Fehler',
      success: 'Erfolg',
      retry: 'Erneut versuchen',
      cancel: 'Abbrechen',
      save: 'Speichern',
      delete: 'Löschen',
      edit: 'Bearbeiten',
      share: 'Teilen',
      download: 'Herunterladen'
    },
    
    // Recipe Form Übersetzungen
    recipeForm: {
      title: 'Rezept Finder',
      subtitle: 'Geben Sie einen Essen-Namen ein und erhalten Sie die 10 besten Rezepte!',
      inputLabel: 'Was möchten Sie kochen?',
      placeholder: 'z.B. Schokoladenkuchen, Pasta, Schnitzel...',
      searchButton: 'Rezepte finden',
      searching: 'Suche...',
      newSearch: 'Neue Suche',
      noResults: 'Keine Rezepte gefunden',
      noResultsDesc: 'Versuchen Sie es mit einem anderen Essen oder überprüfen Sie die Eingabe.',
      resultsTitle: 'Rezepte für',
      showMore: 'Mehr anzeigen',
      showLess: 'Weniger anzeigen',
      maxRetries: 'Maximale Anzahl von Versuchen erreicht. Bitte versuchen Sie es später erneut.'
    },
    
    // Recipe Details Übersetzungen
    recipe: {
      nutrition: 'Nährwerte pro Portion:',
      ingredients: 'Zutaten:',
      instructions: 'Zubereitung:',
      calories: 'Kalorien:',
      protein: 'Protein:',
      carbs: 'Kohlenhydrate:',
      fat: 'Fett:',
      fiber: 'Ballaststoffe:',
      difficulty: 'Schwierigkeit:',
      prepTime: 'Zubereitungszeit:',
      servings: 'Portionen:'
    },
    
    // Language Selector Übersetzungen
    language: {
      label: 'Sprache',
      select: 'Sprache wählen',
      current: 'Aktuelle Sprache'
    }
  },
  
  en: {
    app: {
      title: 'MyApp - Recipe Finder',
      description: 'Find the best recipes with AI',
      loading: 'Loading...',
      error: 'Error',
      success: 'Success',
      retry: 'Try again',
      cancel: 'Cancel',
      save: 'Save',
      delete: 'Delete',
      edit: 'Edit',
      share: 'Share',
      download: 'Download'
    },
    
    recipeForm: {
      title: 'Recipe Finder',
      subtitle: 'Enter a food name and get the 10 best recipes!',
      inputLabel: 'What would you like to cook?',
      placeholder: 'e.g. Chocolate cake, Pasta, Schnitzel...',
      searchButton: 'Find recipes',
      searching: 'Searching...',
      newSearch: 'New search',
      noResults: 'No recipes found',
      noResultsDesc: 'Try a different food or check your input.',
      resultsTitle: 'recipes for',
      showMore: 'Show more',
      showLess: 'Show less',
      maxRetries: 'Maximum number of attempts reached. Please try again later.'
    },
    
    recipe: {
      nutrition: 'Nutrition per serving:',
      ingredients: 'Ingredients:',
      instructions: 'Instructions:',
      calories: 'Calories:',
      protein: 'Protein:',
      carbs: 'Carbs:',
      fat: 'Fat:',
      fiber: 'Fiber:',
      difficulty: 'Difficulty:',
      prepTime: 'Prep time:',
      servings: 'Servings:'
    },
    
    language: {
      label: 'Language',
      select: 'Select language',
      current: 'Current language'
    }
  },
  
  fa: {
    app: {
      title: 'مای‌اپ - جستجوگر دستور العمل',
      description: 'بهترین دستور العمل‌ها را با هوش مصنوعی پیدا کنید',
      loading: 'بارگذاری...',
      error: 'خطا',
      success: 'موفقیت',
      retry: 'دوباره امتحان کنید',
      cancel: 'لغو',
      save: 'ذخیره',
      delete: 'حذف',
      edit: 'ویرایش',
      share: 'اشتراک‌گذاری',
      download: 'دانلود'
    },
    
    recipeForm: {
      title: 'جستجوگر دستور العمل',
      subtitle: 'نام غذا را وارد کنید و 10 دستور العمل برتر را دریافت کنید!',
      inputLabel: 'چه چیزی می‌خواهید بپزید؟',
      placeholder: 'مثال: کیک شکلاتی، پاستا، شنیسل...',
      searchButton: 'جستجوی دستور العمل',
      searching: 'در حال جستجو...',
      newSearch: 'جستجوی جدید',
      noResults: 'هیچ دستور العملی یافت نشد',
      noResultsDesc: 'با غذای دیگری امتحان کنید یا ورودی خود را بررسی کنید.',
      resultsTitle: 'دستور العمل برای',
      showMore: 'نمایش بیشتر',
      showLess: 'نمایش کمتر',
      maxRetries: 'به حداکثر تعداد تلاش رسیده‌اید. لطفاً بعداً دوباره امتحان کنید.'
    },
    
    recipe: {
      nutrition: 'ارزش غذایی در هر سرو:',
      ingredients: 'مواد لازم:',
      instructions: 'دستور العمل:',
      calories: 'کالری:',
      protein: 'پروتئین:',
      carbs: 'کربوهیدرات:',
      fat: 'چربی:',
      fiber: 'فیبر:',
      difficulty: 'سختی:',
      prepTime: 'زمان آماده‌سازی:',
      servings: 'سرو:'
    },
    
    language: {
      label: 'زبان',
      select: 'انتخاب زبان',
      current: 'زبان فعلی'
    }
  }
};

// Context erstellen
const LanguageContext = createContext();

// Provider Komponente
export const LanguageProvider = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState('de');
  const [isLoading, setIsLoading] = useState(true);

  // Sprache aus LocalStorage laden
  useEffect(() => {
    const savedLanguage = localStorage.getItem('selectedLanguage');
    if (savedLanguage && AVAILABLE_LANGUAGES.find(lang => lang.code === savedLanguage)) {
      setCurrentLanguage(savedLanguage);
    }
    setIsLoading(false);
  }, []);

  // Sprache ändern
  const changeLanguage = (languageCode) => {
    const language = AVAILABLE_LANGUAGES.find(lang => lang.code === languageCode);
    if (language) {
      setCurrentLanguage(languageCode);
      localStorage.setItem('selectedLanguage', languageCode);
      
      // HTML dir Attribut setzen
      document.documentElement.dir = language.dir;
      document.documentElement.lang = languageCode;
    }
  };

  // Übersetzung abrufen
  const getText = (category, key) => {
    return TRANSLATIONS[currentLanguage]?.[category]?.[key] || 
           TRANSLATIONS.de[category]?.[key] || 
           `${category}.${key}`;
  };

  // Aktuelle Sprache Info
  const getCurrentLanguageInfo = () => {
    return AVAILABLE_LANGUAGES.find(lang => lang.code === currentLanguage);
  };

  // Alle verfügbaren Sprachen
  const getAvailableLanguages = () => {
    return AVAILABLE_LANGUAGES;
  };

  // Ist RTL Sprache?
  const isRTL = () => {
    const langInfo = getCurrentLanguageInfo();
    return langInfo?.dir === 'rtl';
  };

  // Context Value
  const contextValue = {
    currentLanguage,
    changeLanguage,
    getText,
    getCurrentLanguageInfo,
    getAvailableLanguages,
    isRTL,
    isLoading,
    translations: TRANSLATIONS[currentLanguage]
  };

  return (
    <LanguageContext.Provider value={contextValue}>
      {children}
    </LanguageContext.Provider>
  );
};

// Hook für Context verwenden
export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

// Hilfsfunktionen exportieren
export { AVAILABLE_LANGUAGES, TRANSLATIONS };
export default LanguageContext; 