import React, { useState } from 'react';
import './Header.css';

/**
 * Header Komponente - Lernzwecke
 * 
 * Diese Komponente zeigt verschiedene wichtige React-Konzepte:
 * 1. Funktionale Komponente mit modernem React
 * 2. CSS-Module/Klassen für Styling
 * 3. Responsive Design
 * 4. Navigation mit Links
 * 5. Moderne HTML-Semantik
 * 6. State Management mit useState Hook
 */

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="header">
      {/* Container für den gesamten Header-Inhalt */}
      <div className="header-container">
        
        {/* Logo/Brand Bereich */}
        <div className="logo-section">
          <h1 className="logo">
           
            MeinApp
          </h1>
        </div>

        {/* Navigationsbereich */}
        <nav className={`navigation ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
          <ul className="nav-list">
            <li className="nav-item">
              <a href="#home" className="nav-link active" onClick={() => setIsMobileMenuOpen(false)}>
                Home
              </a>
            </li>
            <li className="nav-item">
              <a href="#about" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>
                Über uns
              </a>
            </li>
            <li className="nav-item">
              <a href="#services" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>
                Services
              </a>
            </li>
            <li className="nav-item">
              <a href="#contact" className="nav-link" onClick={() => setIsMobileMenuOpen(false)}>
                Kontakt
              </a>
            </li>
          </ul>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className={`mobile-menu-btn ${isMobileMenuOpen ? 'open' : ''}`}
          onClick={toggleMobileMenu}
          aria-label="Mobile Menu"
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>
      </div>
    </header>
  );
};

export default Header; 