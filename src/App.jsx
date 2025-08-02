import React from 'react'
import './App.css'

// Importiere unsere neuen Komponenten
import Header from './components/Header'
import Footer from './components/Footer'
import RecipeForm from './components/RecipeForm'
import ErrorBoundary from './components/ErrorBoundary'
import { LanguageProvider } from './contexts/LanguageContext'

/**
 * Haupt-App Komponente - Lernzwecke
 * 
 * Diese Komponente zeigt:
 * 1. Wie man Komponenten importiert und verwendet
 * 2. Layout-Strukturierung mit Header, Main, Footer
 * 3. Komponentenkomposition
 * 4. AI-Integration für Rezept-Finder
 * 5. Globales Sprach-Management
 */

function App() {

  return (
    <LanguageProvider>
      <div className="app">
        {/* Header-Komponente */}
        <Header />
        
        {/* Hauptinhalt der Anwendung */}
        <main className="main-content">
          <div className="content-container">
            {/* Hauptfeature: Recipe Finder mit Error-Boundary */}
            <div className="main-feature">
              <ErrorBoundary>
                <RecipeForm />
              </ErrorBoundary>
            </div>
          </div>
        </main>
        
        {/* Footer-Komponente */}
        <Footer />
      </div>
    </LanguageProvider>
  )
}

export default App
