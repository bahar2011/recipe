import React, { useState } from 'react';
import { FaGlobe, FaChevronDown } from 'react-icons/fa';
import { useLanguage } from '../contexts/LanguageContext';
import './LanguageSelector.css';

/**
 * Language-Selector Komponente für mehrsprachige Rezepte
 * 
 * Unterstützte Sprachen:
 * - Deutsch (Standard)
 * - Englisch
 * - Persisch (Farsi)
 * 
 * Nutzt den LanguageContext für globales State Management
 */

const LanguageSelector = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { 
    currentLanguage, 
    changeLanguage, 
    getAvailableLanguages, 
    getCurrentLanguageInfo,
    getText,
    isRTL
  } = useLanguage();

  // Verfügbare Sprachen aus Context
  const languages = getAvailableLanguages();
  
  // Aktuelle Sprache aus Context
  const currentLanguageInfo = getCurrentLanguageInfo();

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const selectLanguage = (language) => {
    changeLanguage(language.code);
    setIsOpen(false);
  };

  // Klick außerhalb schließt Dropdown
  const handleClickOutside = (event) => {
    if (!event.target.closest('.language-dropdown')) {
      setIsOpen(false);
    }
  };

  // Event Listener für Klick außerhalb
  React.useEffect(() => {
    if (isOpen) {
      document.addEventListener('click', handleClickOutside);
      return () => document.removeEventListener('click', handleClickOutside);
    }
  }, [isOpen]);

  return (
    <div className={`language-selector ${isRTL() ? 'rtl' : ''}`}>
      <div className="language-selector-label">
        <FaGlobe className="language-icon" />
        <span>Sprache / Language / زبان</span>
      </div>
      
      <div className="language-dropdown">
        <button
          className="language-trigger"
          onClick={toggleDropdown}
          aria-expanded={isOpen}
          aria-haspopup="true"
          aria-label={getText('language', 'select')}
        >
          <div className="language-display">
            <span className="language-name">{currentLanguageInfo?.nativeName}</span>
          </div>
          <FaChevronDown className={`chevron ${isOpen ? 'open' : ''}`} />
        </button>

        {isOpen && (
          <div className="language-menu">
            {languages.map((language) => (
              <button
                key={language.code}
                className={`language-option ${currentLanguage === language.code ? 'selected' : ''}`}
                onClick={() => selectLanguage(language)}
                data-lang={language.code}
              >
                <div className="language-info">
                  <span className="language-name">{language.nativeName}</span>
                  <span className="language-description">{language.name}</span>
                </div>
                {currentLanguage === language.code && (
                  <div className="selected-indicator">✓</div>
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
  };
  
export default LanguageSelector; 