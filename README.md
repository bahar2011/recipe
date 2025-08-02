# MeinApp - Recipe Finder with Google Gemini AI

A modern React application for finding the best recipes with the help of Google Gemini AI.

## 🚀 Features

- **Modern React Architecture** with Vite
- **Google Gemini AI Integration** for recipes
- **Responsive Design** for all devices
- **Beautiful UI** with modern CSS
- **Component-based Architecture**
- **State Management** with React Hooks

## 🛠️ Installation

1. **Clone repository:**
   ```bash
   git clone <repository-url>
   cd mein-lern-projekt
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up Google Gemini API Key:**
   - Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Create a new API Key
   - Open the `.env` file in the project directory
   - Replace `your_google_gemini_api_key_here` with your real API Key:
     ```
     VITE_GEMINI_API_KEY=AIzaSyBxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
     ```

4. **Start development server:**
   ```bash
   npm run dev
   ```

## 📋 Usage

1. **Open the app** in your browser
2. **Enter a food item** (e.g., "chocolate cake", "pasta", "schnitzel")
3. **Click on "Find Recipes"**
4. **Wait** while the AI searches for the best recipes
5. **Browse** the 10 best recipes with ingredients and instructions

## 🏗️ Project Structure

```
src/
├── components/
│   ├── Header.jsx          # Header component
│   ├── Header.css          # Header styling
│   ├── Footer.jsx          # Footer component
│   ├── Footer.css          # Footer styling
│   ├── RecipeForm.jsx      # Recipe form
│   └── RecipeForm.css      # Recipe styling
├── services/
│   └── geminiService.js    # Google Gemini AI service
├── App.jsx                 # Main application
├── App.css                 # Main styling
├── index.css               # Global styles
└── main.jsx                # App entry point
```

## 🔧 Technologies

- **React 18** - UI Framework
- **Vite** - Build Tool
- **Google Gemini AI** - AI for recipes
- **CSS3** - Styling with Flexbox & Grid
- **JavaScript ES6+** - Modern language features

## 🎯 Learning Objectives

This app demonstrates:
- ✅ Creating React components
- ✅ State management with useState
- ✅ API integration with external services
- ✅ Async/Await for API calls
- ✅ Error handling and loading states
- ✅ Responsive design
- ✅ Modern CSS with animations
- ✅ Component-based architecture

## 🚨 Important Notes

- **API Key Security:** Never share your API key publicly
- **Limits:** Google Gemini AI has usage limits
- **Internet Connection:** Requires internet for AI API calls
- **Browser Support:** Modern browsers (Chrome, Firefox, Safari, Edge)

## 🛠️ Development

```bash
# Development Server
npm run dev

# Production Build
npm run build

# Preview Production Build
npm run preview
```

## 📖 Next Steps

- Test different food types
- Extend the UI
- Add more AI features
- Implement recipe favorites
- Integrate a database

## 🐛 Troubleshooting

**Problem:** "API Key missing" error
**Solution:** Make sure you have a valid API key in `.env`

**Problem:** "No recipes found"
**Solution:** Try with a different food name

**Problem:** Slow responses
**Solution:** This is normal as AI generation takes time

## 📝 License

MIT License - See LICENSE file for details.
