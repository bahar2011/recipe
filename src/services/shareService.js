/**
 * Share Service für Rezepte
 * Ermöglicht das Teilen von Rezepten über verschiedene Kanäle
 */
class ShareService {
  
  /**
   * Teilt ein Rezept mit der nativen Web Share API oder Fallback
   * @param {Object} recipe - Rezept-Objekt
   * @returns {Promise<boolean>} Erfolgsstatus
   */
  async shareRecipe(recipe) {
    try {
      const shareData = {
        title: `🍴 ${recipe.title}`,
        text: `${recipe.description}\n\n🔥 ${recipe.nutrition?.calories || 0} kcal | ⏱️ ${recipe.prepTime} | 👥 ${recipe.servings}`,
        url: window.location.href
      };

      // Prüfe ob Web Share API verfügbar ist
      if (navigator.share && this.isMobile()) {
        await navigator.share(shareData);
        return true;
      } else {
        // Fallback: Kopiere in Zwischenablage
        return await this.copyToClipboard(recipe);
      }
      
    } catch (error) {
      console.error('Share Error:', error);
      // Fallback bei Fehler
      return await this.copyToClipboard(recipe);
    }
  }

  /**
   * Kopiert Rezept-Text in die Zwischenablage
   * @param {Object} recipe - Rezept-Objekt
   * @returns {Promise<boolean>} Erfolgsstatus
   */
  async copyToClipboard(recipe) {
    try {
      const recipeText = this.formatRecipeText(recipe);
      
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(recipeText);
      } else {
        // Fallback für ältere Browser
        const textArea = document.createElement('textarea');
        textArea.value = recipeText;
        textArea.style.position = 'fixed';
        textArea.style.left = '-999999px';
        textArea.style.top = '-999999px';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        document.execCommand('copy');
        textArea.remove();
      }
      
      return true;
      
    } catch (error) {
      console.error('Clipboard Error:', error);
      return false;
    }
  }

  /**
   * Teilt Rezept per E-Mail
   * @param {Object} recipe - Rezept-Objekt
   */
  shareViaEmail(recipe) {
    const subject = encodeURIComponent(`🍴 Rezept: ${recipe.title}`);
    const body = encodeURIComponent(this.formatRecipeText(recipe));
    const mailtoUrl = `mailto:?subject=${subject}&body=${body}`;
    window.open(mailtoUrl, '_blank');
  }

  /**
   * Teilt Rezept per WhatsApp
   * @param {Object} recipe - Rezept-Objekt
   */
  shareViaWhatsApp(recipe) {
    const text = encodeURIComponent(this.formatRecipeText(recipe));
    const whatsappUrl = `https://wa.me/?text=${text}`;
    window.open(whatsappUrl, '_blank');
  }

  /**
   * Teilt Rezept per Telegram
   * @param {Object} recipe - Rezept-Objekt
   */
  shareViaTelegram(recipe) {
    const text = encodeURIComponent(this.formatRecipeText(recipe));
    const telegramUrl = `https://t.me/share/url?url=${window.location.href}&text=${text}`;
    window.open(telegramUrl, '_blank');
  }

  /**
   * Formatiert Rezept als Text
   * @param {Object} recipe - Rezept-Objekt
   * @returns {string} Formatierter Text
   */
  formatRecipeText(recipe) {
    const nutrition = recipe.nutrition || {};
    
    let text = `🍴 ${recipe.title}\n\n`;
    text += `📝 ${recipe.description}\n\n`;
    
    // Rezept-Infos
    text += `⏱️ Zubereitungszeit: ${recipe.prepTime}\n`;
    text += `👥 Portionen: ${recipe.servings}\n`;
    text += `🔥 Schwierigkeit: ${recipe.difficulty}\n\n`;
    
    // Nährwerte
    text += `📊 Nährwerte pro Portion:\n`;
    text += `🔥 Kalorien: ${nutrition.calories || 0} kcal\n`;
    text += `🥩 Protein: ${nutrition.protein || 0} g\n`;
    text += `🍞 Kohlenhydrate: ${nutrition.carbs || 0} g\n`;
    text += `🧈 Fett: ${nutrition.fat || 0} g\n`;
    text += `🌾 Ballaststoffe: ${nutrition.fiber || 0} g\n\n`;
    
    // Zutaten
    text += `🥘 Zutaten:\n`;
    recipe.ingredients.forEach((ingredient, index) => {
      text += `• ${ingredient}\n`;
    });
    text += '\n';
    
    // Anweisungen
    text += `📋 Zubereitung:\n`;
    recipe.instructions.forEach((instruction, index) => {
      text += `${index + 1}. ${instruction}\n`;
    });
    
    text += '\n─────────────────\n';
    text += '🚀 Erstellt mit MeinApp - Rezept-Finder';
    
    return text;
  }

  /**
   * Prüft ob Gerät mobil ist
   * @returns {boolean} Ist mobil
   */
  isMobile() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
  }

  /**
   * Prüft ob Web Share API verfügbar ist
   * @returns {boolean} Verfügbarkeit
   */
  isShareAPIAvailable() {
    return navigator.share && this.isMobile();
  }
}

// Singleton-Instanz exportieren
const shareService = new ShareService();
export default shareService; 