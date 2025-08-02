# MeinApp - Rezept Finder mit Google Gemini AI

Eine moderne React-Anwendung zum Finden der besten Rezepte mit Hilfe von Google Gemini AI.

## 🚀 Features

- **Moderne React-Architektur** mit Vite
- **Google Gemini AI Integration** für Rezepte
- **Responsive Design** für alle Geräte
- **Schöne UI** mit modernem CSS
- **Component-basierte Architektur**
- **State Management** mit React Hooks

## 🛠️ Installation

1. **Repository klonen:**
   ```bash
   git clone <repository-url>
   cd mein-lern-projekt
   ```

2. **Dependencies installieren:**
   ```bash
   npm install
   ```

3. **Google Gemini API Key einrichten:**
   - Gehen Sie zu [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Erstellen Sie einen neuen API Key
   - Öffnen Sie die `.env` Datei im Projektverzeichnis
   - Ersetzen Sie `your_google_gemini_api_key_here` mit Ihrem echten API Key:
     ```
     VITE_GEMINI_API_KEY=AIzaSyBxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
     ```

4. **Development Server starten:**
   ```bash
   npm run dev
   ```

## 📋 Verwendung

1. **Öffnen Sie die App** in Ihrem Browser
2. **Geben Sie ein Essen ein** (z.B. "Schokoladenkuchen", "Pasta", "Schnitzel")
3. **Klicken Sie auf "Rezepte finden"**
4. **Warten Sie** während die AI die besten Rezepte sucht
5. **Durchsuchen Sie** die 10 besten Rezepte mit Zutaten und Anweisungen

## 🏗️ Projektstruktur

```
src/
├── components/
│   ├── Header.jsx          # Header-Komponente
│   ├── Header.css          # Header-Styling
│   ├── Footer.jsx          # Footer-Komponente
│   ├── Footer.css          # Footer-Styling
│   ├── RecipeForm.jsx      # Rezept-Formular
│   └── RecipeForm.css      # Rezept-Styling
├── services/
│   └── geminiService.js    # Google Gemini AI Service
├── App.jsx                 # Hauptanwendung
├── App.css                 # Haupt-Styling
├── index.css               # Globale Styles
└── main.jsx                # App Entry Point
```

## 🔧 Technologien

- **React 18** - UI Framework
- **Vite** - Build Tool
- **Google Gemini AI** - AI für Rezepte
- **CSS3** - Styling mit Flexbox & Grid
- **JavaScript ES6+** - Moderne Sprache Features

## 🎯 Lernziele

Diese App demonstriert:
- ✅ React Komponenten erstellen
- ✅ State Management mit useState
- ✅ API Integration mit externen Services
- ✅ Async/Await für API Calls
- ✅ Error Handling und Loading States
- ✅ Responsive Design
- ✅ Modern CSS mit Animationen
- ✅ Component-basierte Architektur

## 🚨 Wichtige Hinweise

- **API Key Sicherheit:** Teilen Sie niemals Ihren API Key öffentlich
- **Limits:** Google Gemini AI hat usage limits
- **Internetverbindung:** Benötigt Internet für AI API Calls
- **Browser Support:** Moderne Browser (Chrome, Firefox, Safari, Edge)

## 🛠️ Development

```bash
# Development Server
npm run dev

# Production Build
npm run build

# Preview Production Build
npm run preview
```

## 📖 Weitere Schritte

- Testen Sie verschiedene Essenstypen
- Erweitern Sie das UI
- Fügen Sie mehr AI Features hinzu
- Implementieren Sie Rezept-Favoriten
- Integrieren Sie eine Datenbank

## 🐛 Fehlerbehebung

**Problem:** "API Key fehlt" Fehler
**Lösung:** Stellen Sie sicher, dass Sie einen gültigen API Key in `.env` haben

**Problem:** "Keine Rezepte gefunden"
**Lösung:** Versuchen Sie es mit einem anderen Essen-Namen

**Problem:** Langsame Antworten
**Lösung:** Dies ist normal, da AI-Generierung Zeit braucht

## 📝 Lizenz

MIT License - Siehe LICENSE Datei für Details.
