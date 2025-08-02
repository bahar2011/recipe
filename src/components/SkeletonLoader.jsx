import React from 'react';
import './SkeletonLoader.css';

/**
 * Skeleton Loader für bessere Loading-Experience
 * Zeigt Platzhalter-Inhalte während des Ladens
 */

// Einzelne Skeleton-Rezeptkarte
const SkeletonRecipeCard = () => {
  return (
    <div className="skeleton-recipe-card">
      <div className="skeleton-header">
        <div className="skeleton-title"></div>
        <div className="skeleton-meta">
          <div className="skeleton-meta-item"></div>
          <div className="skeleton-meta-item"></div>
          <div className="skeleton-meta-item"></div>
          <div className="skeleton-meta-item"></div>
        </div>
      </div>
      <div className="skeleton-description"></div>
      <div className="skeleton-description short"></div>
      <div className="skeleton-actions">
        <div className="skeleton-button"></div>
        <div className="skeleton-action-buttons">
          <div className="skeleton-icon-button"></div>
          <div className="skeleton-icon-button"></div>
        </div>
      </div>
    </div>
  );
};

// Grid mit mehreren Skeleton-Karten
const SkeletonRecipeGrid = ({ count = 6 }) => {
  return (
    <div className="skeleton-recipes-container">
      <div className="skeleton-results-header">
        <div className="skeleton-header-title"></div>
        <div className="skeleton-header-subtitle"></div>
      </div>
      <div className="skeleton-recipes-grid">
        {Array.from({ length: count }, (_, index) => (
          <SkeletonRecipeCard key={index} />
        ))}
      </div>
    </div>
  );
};

// Loading-Balken mit Prozent
const SkeletonProgressBar = ({ progress = 0 }) => {
  return (
    <div className="skeleton-progress-container">
      <div className="skeleton-progress-bar">
        <div 
          className="skeleton-progress-fill" 
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      <div className="skeleton-progress-text">
        {progress < 30 && "🔍 KI durchsucht Rezepte..."}
        {progress >= 30 && progress < 60 && "🧠 Analysiere Nährwerte..."}
        {progress >= 60 && progress < 90 && "📊 Berechne Kalorien..."}
        {progress >= 90 && "✨ Bereite Ergebnisse vor..."}
      </div>
    </div>
  );
};

// Pulsierender Skeleton-Text
const SkeletonText = ({ width = "100%", height = "20px", className = "" }) => {
  return (
    <div 
      className={`skeleton-text ${className}`}
      style={{ width, height }}
    ></div>
  );
};

// Skeleton für einzelne Zutaten/Anweisungen
const SkeletonList = ({ items = 5, type = "ingredients" }) => {
  return (
    <div className="skeleton-list">
      <div className="skeleton-list-title"></div>
      {Array.from({ length: items }, (_, index) => (
        <div key={index} className={`skeleton-list-item ${type}`}>
          <div className="skeleton-bullet"></div>
          <div className="skeleton-list-text"></div>
        </div>
      ))}
    </div>
  );
};

export {
  SkeletonRecipeCard,
  SkeletonRecipeGrid,
  SkeletonProgressBar,
  SkeletonText,
  SkeletonList
}; 