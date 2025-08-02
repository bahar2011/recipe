import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

/**
 * PDF Export Service für Rezepte
 * Erstellt schöne PDF-Dateien aus Rezept-Daten
 */
class PDFService {
  
  /**
   * Exportiert ein Rezept als PDF
   * @param {Object} recipe - Rezept-Objekt
   * @returns {Promise<void>}
   */
  async exportRecipeToPDF(recipe) {
    try {
      // PDF-Dokument erstellen mit UTF-8 Support
      const pdf = new jsPDF({
        orientation: 'p',
        unit: 'mm',
        format: 'a4'
      });
      
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      let yPosition = 20;

      // Schriftarten und Farben definieren
      const primaryColor = [255, 107, 107]; // #ff6b6b
      const textColor = [44, 62, 80]; // #2c3e50
      const grayColor = [102, 102, 102]; // #666

      // Hilfsfunktion für sauberen Text ohne Emojis
      const cleanText = (text) => {
        return text.replace(/[^\u0000-\u007F]/g, "").trim();
      };

      // Titel
      pdf.setFontSize(24);
      pdf.setTextColor(...primaryColor);
      pdf.text(this.cleanTextForPDF(recipe.title), 20, yPosition);
      yPosition += 15;

      // Beschreibung
      pdf.setFontSize(12);
      pdf.setTextColor(...grayColor);
      const descriptionLines = pdf.splitTextToSize(this.cleanTextForPDF(recipe.description), pageWidth - 40);
      pdf.text(descriptionLines, 20, yPosition);
      yPosition += (descriptionLines.length * 6) + 10;

      // Rezept-Informationen
      pdf.setFontSize(11);
      pdf.setTextColor(...textColor);
      pdf.text(`Zubereitungszeit: ${this.cleanTextForPDF(recipe.prepTime)}`, 20, yPosition);
      yPosition += 6;
      pdf.text(`Portionen: ${this.cleanTextForPDF(recipe.servings)}`, 20, yPosition);
      yPosition += 6;
      pdf.text(`Schwierigkeit: ${this.cleanTextForPDF(recipe.difficulty)}`, 20, yPosition);
      yPosition += 15;

      // Nährwerte-Sektion
      pdf.setFontSize(16);
      pdf.setTextColor(...primaryColor);
      pdf.text('NAEHRWERTE PRO PORTION:', 20, yPosition);
      yPosition += 10;

      pdf.setFontSize(11);
      pdf.setTextColor(...textColor);
      pdf.text(`Kalorien: ${recipe.nutrition?.calories || 0} kcal`, 20, yPosition);
      yPosition += 6;
      pdf.text(`Protein: ${recipe.nutrition?.protein || 0} g`, 20, yPosition);
      yPosition += 6;
      pdf.text(`Kohlenhydrate: ${recipe.nutrition?.carbs || 0} g`, 20, yPosition);
      yPosition += 6;
      pdf.text(`Fett: ${recipe.nutrition?.fat || 0} g`, 20, yPosition);
      yPosition += 6;
      pdf.text(`Ballaststoffe: ${recipe.nutrition?.fiber || 0} g`, 20, yPosition);
      yPosition += 15;

      // Zutaten-Sektion
      pdf.setFontSize(16);
      pdf.setTextColor(...primaryColor);
      pdf.text('ZUTATEN:', 20, yPosition);
      yPosition += 10;

      pdf.setFontSize(11);
      pdf.setTextColor(...textColor);
      recipe.ingredients.forEach((ingredient, index) => {
        if (yPosition > pageHeight - 20) {
          pdf.addPage();
          yPosition = 20;
        }
        pdf.text(`- ${this.cleanTextForPDF(ingredient)}`, 25, yPosition);
        yPosition += 6;
      });
      yPosition += 10;

      // Anweisungen-Sektion
      pdf.setFontSize(16);
      pdf.setTextColor(...primaryColor);
      pdf.text('ZUBEREITUNG:', 20, yPosition);
      yPosition += 10;

      pdf.setFontSize(11);
      pdf.setTextColor(...textColor);
      recipe.instructions.forEach((instruction, index) => {
        if (yPosition > pageHeight - 30) {
          pdf.addPage();
          yPosition = 20;
        }
        
        const stepText = `${index + 1}. ${this.cleanTextForPDF(instruction)}`;
        const lines = pdf.splitTextToSize(stepText, pageWidth - 40);
        pdf.text(lines, 25, yPosition);
        yPosition += (lines.length * 6) + 4;
      });

      // Footer
      pdf.setFontSize(8);
      pdf.setTextColor(...grayColor);
      pdf.text('Erstellt mit MeinApp - Rezept-Finder', 20, pageHeight - 10);
      pdf.text(new Date().toLocaleDateString('de-DE'), pageWidth - 40, pageHeight - 10);

      // PDF speichern
      const fileName = `${recipe.title.replace(/[^a-zA-Z0-9]/g, '_')}_Rezept.pdf`;
      pdf.save(fileName);
      
      return { success: true, message: 'PDF erfolgreich erstellt!' };
      
    } catch (error) {
      console.error('PDF Export Error:', error);
      throw new Error('Fehler beim PDF-Export. Bitte versuchen Sie es erneut.');
    }
  }

  /**
   * Erstellt einen Screenshot eines DOM-Elements und fügt ihn ins PDF ein
   * @param {HTMLElement} element - DOM-Element
   * @param {jsPDF} pdf - PDF-Dokument
   * @param {number} yPosition - Y-Position im PDF
   * @returns {Promise<number>} Neue Y-Position
   */
  async addElementToPDF(element, pdf, yPosition) {
    try {
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        allowTaint: true
      });
      
      const imgData = canvas.toDataURL('image/png');
      const imgWidth = pdf.internal.pageSize.getWidth() - 40;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 20, yPosition, imgWidth, imgHeight);
      
      return yPosition + imgHeight + 10;
      
    } catch (error) {
      console.error('Screenshot Error:', error);
      return yPosition;
    }
  }

  /**
   * Bereinigt Text für PDF-Export (entfernt Emojis und problematische Zeichen)
   * @param {string} text - Zu bereinigender Text
   * @returns {string} Bereinigter Text
   */
  cleanTextForPDF(text) {
    if (!text) return '';
    
    return text
      // Emojis entfernen
      .replace(/[\u{1F600}-\u{1F64F}]|[\u{1F300}-\u{1F5FF}]|[\u{1F680}-\u{1F6FF}]|[\u{1F1E0}-\u{1F1FF}]|[\u{2600}-\u{26FF}]|[\u{2700}-\u{27BF}]/gu, '')
      // Deutsche Umlaute korrekt ersetzen
      .replace(/ä/g, 'ae')
      .replace(/ö/g, 'oe') 
      .replace(/ü/g, 'ue')
      .replace(/Ä/g, 'Ae')
      .replace(/Ö/g, 'Oe')
      .replace(/Ü/g, 'Ue')
      .replace(/ß/g, 'ss')
      // Andere problematische Zeichen entfernen
      .replace(/[^\x00-\x7F]/g, '')
      // Mehrfache Leerzeichen durch einfache ersetzen
      .replace(/\s+/g, ' ')
      // Führende und abschließende Leerzeichen entfernen
      .trim();
  }
}

// Singleton-Instanz exportieren
const pdfService = new PDFService();
export default pdfService; 