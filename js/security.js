/**
 * Módulo de Seguridad y Sanitización - ¿Quién sale vivo del bar?
 * Previene XSS, Prototype Pollution, desbordamiento de mazo y datos corruptos.
 */

export const Security = {
  MAX_FILE_SIZE_BYTES: 150 * 1024, // 150 KB máximo
  MIN_CARDS: 5,
  MAX_CARDS: 200,
  MIN_CARD_LENGTH: 10,
  MAX_CARD_LENGTH: 280,
  MAX_NAME_LENGTH: 16,

  /**
   * Limpia y normaliza cualquier cadena de texto ingresada por el usuario.
   * Nota: El renderizado en DOM siempre debe usar .textContent adicionalmente.
   */
  sanitizeText(input, maxLength = 280) {
    if (typeof input !== 'string') return '';
    return input
      .replace(/[\u0000-\u001F\u007F-\u009F]/g, '') // Elimina caracteres de control
      .replace(/\s+/g, ' ')                        // Colapsa espacios múltiples
      .trim()
      .slice(0, maxLength);
  },

  /**
   * Valida el alias de un jugador.
   */
  validatePlayerName(rawName) {
    const clean = this.sanitizeText(rawName, this.MAX_NAME_LENGTH);
    if (clean.length < 2) {
      return { valid: false, error: 'El apodo debe tener al menos 2 caracteres.' };
    }
    const safePattern = /^[a-zA-Z0-9áéíóúÁÉÍÓÚñÑüÜ _-]+$/;
    if (!safePattern.test(clean)) {
      return { valid: false, error: 'El apodo contiene caracteres no permitidos.' };
    }
    return { valid: true, value: clean };
  },

  /**
   * Valida el formato de código de sala (6 caracteres alfanuméricos en mayúscula).
   */
  validateRoomCode(rawCode) {
    if (typeof rawCode !== 'string') return { valid: false, error: 'Código inválido.' };
    const clean = rawCode.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6);
    if (clean.length !== 6) {
      return { valid: false, error: 'El código de sala debe tener 6 caracteres.' };
    }
    return { valid: true, value: clean };
  },

  /**
   * Valida el texto de una sola carta antes de agregarla o editarla.
   */
  validateCardText(rawText) {
    const clean = this.sanitizeText(rawText, this.MAX_CARD_LENGTH);
    if (clean.length < this.MIN_CARD_LENGTH) {
      return {
        valid: false,
        error: `La premisa debe tener al menos ${this.MIN_CARD_LENGTH} caracteres.`
      };
    }
    return { valid: true, value: clean };
  },

  /**
   * Valida y reconstruye de forma segura un mazo importado desde un archivo .json.
   * Elimina cualquier propiedad extraña o intento de Prototype Pollution.
   */
  validateAndSanitizeDeckJSON(fileSize, rawJsonString) {
    if (fileSize > this.MAX_FILE_SIZE_BYTES) {
      return { valid: false, error: 'El archivo excede el límite permitido de 150 KB.' };
    }

    let parsed;
    try {
      parsed = JSON.parse(rawJsonString);
    } catch {
      return { valid: false, error: 'El archivo no es un JSON válido.' };
    }

    const rawArray = Array.isArray(parsed) ? parsed : parsed?.cards;

    if (!Array.isArray(rawArray)) {
      return { valid: false, error: 'Estructura inválida: se esperaba una lista de cartas.' };
    }

    if (rawArray.length < this.MIN_CARDS) {
      return { valid: false, error: `El mazo debe tener al menos ${this.MIN_CARDS} cartas.` };
    }

    if (rawArray.length > this.MAX_CARDS) {
      return { valid: false, error: `El mazo no puede superar las ${this.MAX_CARDS} cartas.` };
    }

    const cleanDeck = [];
    const seenTexts = new Set();

    for (let i = 0; i < rawArray.length; i++) {
      const item = rawArray[i];
      if (Object.prototype.toString.call(item) !== '[object Object]') continue;
      if (Object.prototype.hasOwnProperty.call(item, '__proto__')) continue;

      const rawText = typeof item.text === 'string' ? item.text : '';
      const cleanText = this.sanitizeText(rawText, this.MAX_CARD_LENGTH);

      if (cleanText.length >= this.MIN_CARD_LENGTH && !seenTexts.has(cleanText.toLowerCase())) {
        seenTexts.add(cleanText.toLowerCase());
        cleanDeck.push({
          id: `card_${Date.now()}_${i}`,
          text: cleanText,
          used: false
        });
      }
    }

    if (cleanDeck.length < this.MIN_CARDS) {
      return {
        valid: false,
        error: `Tras limpiar duplicados o cartas muy cortas, quedaron menos de ${this.MIN_CARDS} cartas válidas.`
      };
    }

    return { valid: true, deck: cleanDeck };
  }
};
