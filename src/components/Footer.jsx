import React from 'react';
import { 
  FaFacebookF, 
  FaTwitter, 
  FaLinkedinIn, 
  FaGithub, 
  FaEnvelope, 
  FaPhone, 
  FaMapMarkerAlt 
} from 'react-icons/fa';
import './Footer.css';

/**
 * Footer Komponente - Lernzwecke
 * 
 * Diese Komponente demonstriert:
 * 1. Strukturierte Footer-Layouts
 * 2. Flexbox für responsive Layouts
 * 3. Multiple Content-Bereiche
 * 4. Social Media Links mit echten Icons
 * 5. Copyright und rechtliche Informationen
 */

const Footer = () => {
  // Aktuelles Jahr für Copyright dynamisch ermitteln
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      {/* Hauptinhalt des Footers */}
      <div className="footer-content">
        
        {/* Erste Spalte: Über uns */}
        <div className="footer-section">
          <h3 className="footer-title">MeinApp</h3>
          <p className="footer-description">
            Eine moderne React-Anwendung zum Lernen und Experimentieren 
            mit den neuesten Web-Technologien.
          </p>
          <div className="social-links">
            <a href="#" className="social-link facebook" aria-label="Facebook">
              <FaFacebookF />
            </a>
            <a href="#" className="social-link twitter" aria-label="Twitter">
              <FaTwitter />
            </a>
            <a href="#" className="social-link linkedin" aria-label="LinkedIn">
              <FaLinkedinIn />
            </a>
            <a href="#" className="social-link github" aria-label="GitHub">
              <FaGithub />
            </a>
          </div>
        </div>

        {/* Zweite Spalte: Quick Links */}
        <div className="footer-section">
          <h3 className="footer-title">Quick Links</h3>
          <ul className="footer-links">
            <li><a href="#home" className="footer-link">Home</a></li>
            <li><a href="#about" className="footer-link">Über uns</a></li>
            <li><a href="#services" className="footer-link">Services</a></li>
            <li><a href="#contact" className="footer-link">Kontakt</a></li>
          </ul>
        </div>

        {/* Dritte Spalte: Rechtliches */}
        <div className="footer-section">
          <h3 className="footer-title">Rechtliches</h3>
          <ul className="footer-links">
            <li><a href="#privacy" className="footer-link">Datenschutz</a></li>
            <li><a href="#terms" className="footer-link">AGB</a></li>
            <li><a href="#imprint" className="footer-link">Impressum</a></li>
            <li><a href="#cookies" className="footer-link">Cookies</a></li>
          </ul>
        </div>

        {/* Vierte Spalte: Kontakt */}
        <div className="footer-section">
          <h3 className="footer-title">Kontakt</h3>
          <div className="contact-info">
            <p><FaEnvelope className="contact-icon" /> info@meinapp.de</p>
            <p><FaPhone className="contact-icon" /> +49 123 456 789</p>
            <p><FaMapMarkerAlt className="contact-icon" /> Berlin, Deutschland</p>
          </div>
        </div>
      </div>

      {/* Copyright Bereich */}
      <div className="footer-bottom">
        <div className="footer-bottom-content">
          <p>&copy; {currentYear} MeinApp. Alle Rechte vorbehalten.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 