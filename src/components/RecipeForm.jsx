import React, { useState, useCallback } from 'react';
import geminiService from '../services/geminiService';
import pdfService from '../services/pdfService';
import shareService from '../services/shareService';
import LanguageSelector from './LanguageSelector';
import { useLanguage } from '../contexts/LanguageContext';
import { 
  FaShare, 
  FaFilePdf, 
  FaClipboard, 
  FaEnvelope, 
  FaWhatsapp, 
  FaTelegram,
  FaSpinner,
  FaCheck,
  FaClock,
  FaUsers,
  FaFire,
  FaChartLine,
  FaUtensils,
  FaListOl,
  FaRedo,
  FaExclamationTriangle
} from 'react-icons/fa';
import { SkeletonRecipeGrid, SkeletonProgressBar } from './SkeletonLoader';
import { ErrorFallback } from './ErrorBoundary';
import './RecipeForm.css';

const RecipeForm = () => {
  // State für Form und Rezepte
  const [foodName, setFoodName] = useState('');
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);
  
  // Enhanced Loading States
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [retryCount, setRetryCount] = useState(0);
  const [isRetrying, setIsRetrying] = useState(false);
  
  const MAX_RETRIES = 3;

  // Language Context Hook
  const { 
    currentLanguage, 
    getText, 
    isRTL,
    getCurrentLanguageInfo 
  } = useLanguage();

  /**
   * Simuliert Progress-Updates während des Ladens
   */
  const simulateProgress = useCallback(() => {
    return new Promise((resolve) => {
      let progress = 0;
      const interval = setInterval(() => {
        progress += Math.random() * 15 + 5; // 5-20% increments
        if (progress >= 95) {
          setLoadingProgress(95);
          clearInterval(interval);
          resolve();
        } else {
          setLoadingProgress(Math.min(progress, 95));
        }
      }, 300);
    });
  }, []);

  /**
   * Erweiterte Submit-Funktion mit Progress und Retry
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    await performSearch(false);
  };

  /**
   * Führt die Suche durch mit erweiterten Loading-States
   * @param {boolean} isRetry - Ob es sich um einen Retry handelt
   */
  const performSearch = async (isRetry) => {
    // Validierung
    if (!foodName.trim()) {
      setError('Bitte geben Sie einen Essen-Namen ein.');
      return;
    }

    // Reset/Setup states
    setError(null);
    setRecipes([]);
    setLoading(true);
    setLoadingProgress(0);
    setHasSearched(true);
    
    if (isRetry) {
      setIsRetrying(true);
    }

    try {
      // Progress-Simulation starten
      const progressPromise = simulateProgress();
      
      // API Call zu Gemini mit gewählter Sprache
      const recipesPromise = geminiService.getRecipes(foodName.trim(), currentLanguage);
      
      // Warten auf beide Promises
      const [_, fetchedRecipes] = await Promise.all([progressPromise, recipesPromise]);
      
      // Finalen Progress setzen
      setLoadingProgress(100);
      
      // Kurze Verzögerung für UX
      await new Promise(resolve => setTimeout(resolve, 300));
      
      setRecipes(fetchedRecipes);
      setRetryCount(0); // Reset retry count on success
      
      // Erfolg Feedback
      console.log('✅ Erfolgreich', fetchedRecipes.length, 'Rezepte geladen');
      
    } catch (err) {
      console.error('❌ Fehler beim Laden der Rezepte:', err);
      setError({
        message: err.message || 'Fehler beim Laden der Rezepte.',
        canRetry: retryCount < MAX_RETRIES,
        retryCount: retryCount
      });
    } finally {
      setLoading(false);
      setIsRetrying(false);
      setLoadingProgress(0);
    }
  };

  /**
   * Retry-Mechanismus
   */
  const handleRetry = async () => {
    if (retryCount >= MAX_RETRIES) {
      setError({
        message: getText('recipeForm', 'maxRetries'),
        canRetry: false,
        retryCount: retryCount
      });
      return;
    }
    
    setRetryCount(prev => prev + 1);
    await performSearch(true);
  };

  /**
   * Reset Form und Ergebnisse
   */
  const handleReset = () => {
    setFoodName('');
    setRecipes([]);
    setError(null);
    setHasSearched(false);
  };

  /**
   * Behandelt Input Changes
   * @param {Event} e - Input Change Event
   */
  const handleInputChange = (e) => {
    setFoodName(e.target.value);
    // Clear error when user starts typing
    if (error) {
      setError(null);
    }
  };

  return (
    <div className={`recipe-form-container ${isRTL() ? 'rtl' : ''}`} dir={isRTL() ? 'rtl' : 'ltr'}>
      {/* Form Header */}
      <div className="form-header">
        <h2 className="form-title">
          <span className="title-icon">🍽️</span>
          {getText('recipeForm', 'title')}
        </h2>
        <p className="form-subtitle">
          {getText('recipeForm', 'subtitle')}
        </p>
      </div>

      {/* Language Selector */}
      <LanguageSelector />

      {/* Recipe Search Form */}
      <form onSubmit={handleSubmit} className="recipe-form">
        <div className="form-group">
          <label htmlFor="foodName" className="input-label">
            {getText('recipeForm', 'inputLabel')}
          </label>
          <div className="input-container">
            <input
              id="foodName"
              type="text"
              value={foodName}
              onChange={handleInputChange}
              placeholder={getText('recipeForm', 'placeholder')}
              className={`recipe-input ${error ? 'error' : ''}`}
              disabled={loading}
              dir={isRTL() ? 'rtl' : 'ltr'}
            />
            <div className="input-buttons">
              {foodName && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="clear-button"
                  disabled={loading}
                >
                  ✖️
                </button>
              )}
              <button
                type="submit"
                disabled={loading || !foodName.trim()}
                className="search-button"
              >
                {loading ? (
                  <>
                    <span className="loading-spinner"></span>
                    {getText('recipeForm', 'searching')}
                  </>
                ) : (
                  <>
                    <span className="search-icon">🔍</span>
                    {getText('recipeForm', 'searchButton')}
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </form>

      {/* Enhanced Loading mit Progress */}
      {loading && (
        <>
          <SkeletonProgressBar progress={loadingProgress} />
          <SkeletonRecipeGrid count={6} />
        </>
      )}

      {/* Enhanced Error Anzeige mit Retry */}
      {error && (
        <ErrorFallback 
          error={error}
          resetError={handleReset}
          retryAction={error.canRetry ? handleRetry : null}
          isRetrying={isRetrying}
        />
      )}

      {/* No Results */}
      {hasSearched && !loading && recipes.length === 0 && !error && (
        <div className="no-results">
          <span className="no-results-icon">🤔</span>
          <h3>{getText('recipeForm', 'noResults')}</h3>
          <p>{getText('recipeForm', 'noResultsDesc')}</p>
        </div>
      )}

      {/* Recipe Results */}
      {recipes.length > 0 && (
        <div className="recipes-container">
          <div className={`results-header ${isRTL() ? 'rtl' : ''}`} dir={isRTL() ? 'rtl' : 'ltr'}>
            <h3>
              <span className="results-icon">🎉</span>
              {recipes.length} {getText('recipeForm', 'resultsTitle')} "{foodName}"
            </h3>
            <button
              onClick={handleReset}
              className="new-search-button"
            >
              {getText('recipeForm', 'newSearch')}
            </button>
          </div>
          
          <div className="recipes-grid">
            {recipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

/**
 * RecipeCard Komponente - Einzelnes Rezept anzeigen
 * @param {Object} recipe - Rezept Objekt
 */
const RecipeCard = ({ recipe }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const { getText, isRTL } = useLanguage();

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  // Schwierigkeitsgrad Icon
  const getDifficultyIcon = (difficulty) => {
    switch (difficulty.toLowerCase()) {
      case 'einfach':
      case 'easy':
      case 'آسان':
        return '🟢';
      case 'mittel':
      case 'medium':
      case 'متوسط':
        return '🟡';
      case 'schwer':
      case 'hard':
      case 'سخت':
        return '🔴';
      default:
        return '🟡';
    }
  };

  return (
    <div className={`recipe-card ${isRTL() ? 'rtl' : ''}`}>
      <div className="recipe-header">
        <h4 className="recipe-title">{recipe.title}</h4>
        <div className="recipe-meta">
          <span className="recipe-time">
            <FaClock /> {recipe.prepTime}
          </span>
          <span className="recipe-difficulty">
            {getDifficultyIcon(recipe.difficulty)} {recipe.difficulty}
          </span>
          <span className="recipe-servings">
            <FaUsers /> {recipe.servings}
          </span>
          <span className="recipe-calories">
            <FaFire /> {recipe.nutrition?.calories || 0} kcal
          </span>
        </div>
      </div>

      <p className="recipe-description">{recipe.description}</p>

      <div className="recipe-actions">
        <button
          onClick={toggleExpanded}
          className="expand-button"
        >
          {isExpanded ? `▼ ${getText('recipeForm', 'showLess')}` : `▶ ${getText('recipeForm', 'showMore')}`}
        </button>
        
        <div className="action-buttons">
          <ShareButton recipe={recipe} />
          <PDFButton recipe={recipe} />
        </div>
      </div>

      {isExpanded && (
        <div className="recipe-details">
          <div className="nutrition-section">
            <h5><FaChartLine /> {getText('recipe', 'nutrition')}</h5>
            <div className="nutrition-grid">
              <div className="nutrition-item">
                <span className="nutrition-label">{getText('recipe', 'calories')}</span>
                <span className="nutrition-value">{recipe.nutrition?.calories || 0} kcal</span>
              </div>
              <div className="nutrition-item">
                <span className="nutrition-label">{getText('recipe', 'protein')}</span>
                <span className="nutrition-value">{recipe.nutrition?.protein || 0} g</span>
              </div>
              <div className="nutrition-item">
                <span className="nutrition-label">{getText('recipe', 'carbs')}</span>
                <span className="nutrition-value">{recipe.nutrition?.carbs || 0} g</span>
              </div>
              <div className="nutrition-item">
                <span className="nutrition-label">{getText('recipe', 'fat')}</span>
                <span className="nutrition-value">{recipe.nutrition?.fat || 0} g</span>
              </div>
              <div className="nutrition-item">
                <span className="nutrition-label">{getText('recipe', 'fiber')}</span>
                <span className="nutrition-value">{recipe.nutrition?.fiber || 0} g</span>
              </div>
            </div>
          </div>

          <div className="ingredients-section">
            <h5><FaUtensils /> {getText('recipe', 'ingredients')}</h5>
            <ul className="ingredients-list">
              {recipe.ingredients.map((ingredient, index) => (
                <li key={index}>{ingredient}</li>
              ))}
            </ul>
          </div>

          <div className="instructions-section">
            <h5><FaListOl /> {getText('recipe', 'instructions')}</h5>
            <ol className="instructions-list">
              {recipe.instructions.map((instruction, index) => (
                <li key={index}>{instruction}</li>
              ))}
            </ol>
          </div>
        </div>
      )}
    </div>
  );
};

/**
 * ShareButton Komponente
 * Ermöglicht das Teilen von Rezepten
 */
const ShareButton = ({ recipe }) => {
  const [isSharing, setIsSharing] = useState(false);
  const [shareSuccess, setShareSuccess] = useState(false);
  const [showShareOptions, setShowShareOptions] = useState(false);

  const handleShare = async () => {
    setIsSharing(true);
    try {
      const success = await shareService.shareRecipe(recipe);
      if (success) {
        setShareSuccess(true);
        setTimeout(() => setShareSuccess(false), 2000);
      }
    } catch (error) {
      console.error('Share failed:', error);
    } finally {
      setIsSharing(false);
    }
  };

  const handleEmailShare = () => {
    shareService.shareViaEmail(recipe);
    setShowShareOptions(false);
  };

  const handleWhatsAppShare = () => {
    shareService.shareViaWhatsApp(recipe);
    setShowShareOptions(false);
  };

  const handleTelegramShare = () => {
    shareService.shareViaTelegram(recipe);
    setShowShareOptions(false);
  };

  return (
    <div className="share-button-container">
      <button
        onClick={shareService.isShareAPIAvailable() ? handleShare : () => setShowShareOptions(!showShareOptions)}
        className={`share-button ${shareSuccess ? 'success' : ''}`}
        disabled={isSharing}
        title="Rezept teilen"
      >
        {isSharing ? <FaSpinner className="spinning" /> : shareSuccess ? <FaCheck /> : <FaShare />}
      </button>

      {showShareOptions && (
        <div className="share-options">
          <button onClick={handleShare} className="share-option" title="In Zwischenablage kopieren">
            <FaClipboard />
          </button>
          <button onClick={handleEmailShare} className="share-option" title="Per E-Mail teilen">
            <FaEnvelope />
          </button>
          <button onClick={handleWhatsAppShare} className="share-option whatsapp" title="Per WhatsApp teilen">
            <FaWhatsapp />
          </button>
          <button onClick={handleTelegramShare} className="share-option telegram" title="Per Telegram teilen">
            <FaTelegram />
          </button>
        </div>
      )}
    </div>
  );
};

/**
 * PDFButton Komponente
 * Ermöglicht PDF-Export von Rezepten
 */
const PDFButton = ({ recipe }) => {
  const [isExporting, setIsExporting] = useState(false);
  const [exportSuccess, setExportSuccess] = useState(false);

  const handlePDFExport = async () => {
    setIsExporting(true);
    try {
      await pdfService.exportRecipeToPDF(recipe);
      setExportSuccess(true);
      setTimeout(() => setExportSuccess(false), 2000);
    } catch (error) {
      console.error('PDF Export failed:', error);
      alert('PDF-Export fehlgeschlagen. Bitte versuchen Sie es erneut.');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <button
      onClick={handlePDFExport}
      className={`pdf-button ${exportSuccess ? 'success' : ''}`}
      disabled={isExporting}
      title="Als PDF speichern"
    >
      {isExporting ? <FaSpinner className="spinning" /> : exportSuccess ? <FaCheck /> : <FaFilePdf />}
    </button>
  );
};

export default RecipeForm; 