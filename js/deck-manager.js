/**
 * Gestor de Mazos - ¿Quién sale vivo del bar?
 * CRUD en vivo sobre Firestore + Exportación e Importación segura (.json).
 */

import { db, doc, updateDoc, runTransaction, arrayUnion } from './firebase-config.js';
import { Security } from './security.js';

export const DeckManager = {
  /**
   * Agrega una nueva carta al mazo de la sala.
   */
  async addCard(roomId, rawText, currentDeck) {
    const check = Security.validateCardText(rawText);
    if (!check.valid) {
      throw new Error(check.error);
    }

    if (currentDeck.length >= Security.MAX_CARDS) {
      throw new Error(`El mazo alcanzó el máximo de ${Security.MAX_CARDS} cartas.`);
    }

    const duplicate = currentDeck.some(
      (c) => c.text.toLowerCase() === check.value.toLowerCase()
    );
    if (duplicate) {
      throw new Error('Esa premisa ya existe en el mazo de la sala.');
    }

    const newCard = {
      id: `card_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
      text: check.value,
      used: false
    };

    const roomRef = doc(db, 'rooms', roomId);
    await updateDoc(roomRef, {
      deck: arrayUnion(newCard)
    });

    return newCard;
  },

  /**
   * Edita el texto de una carta específica mediante transacción segura.
   */
  async editCard(roomId, cardId, rawNewText) {
    const check = Security.validateCardText(rawNewText);
    if (!check.valid) {
      throw new Error(check.error);
    }

    const roomRef = doc(db, 'rooms', roomId);
    await runTransaction(db, async (tx) => {
      const snap = await tx.get(roomRef);
      if (!snap.exists()) throw new Error('La sala ya no existe.');

      const deck = snap.data().deck || [];
      const duplicate = deck.some(
        (c) => c.id !== cardId && c.text.toLowerCase() === check.value.toLowerCase()
      );
      if (duplicate) {
        throw new Error('Ya existe otra carta con ese mismo texto.');
      }

      const updatedDeck = deck.map((card) =>
        card.id === cardId ? { ...card, text: check.value } : card
      );

      tx.update(roomRef, { deck: updatedDeck });
    });
  },

  /**
   * Elimina una carta manteniendo un mínimo de 5 cartas jugables.
   */
  async deleteCard(roomId, cardId) {
    const roomRef = doc(db, 'rooms', roomId);
    await runTransaction(db, async (tx) => {
      const snap = await tx.get(roomRef);
      if (!snap.exists()) throw new Error('La sala ya no existe.');

      const deck = snap.data().deck || [];
      if (deck.length <= Security.MIN_CARDS) {
        throw new Error(`Debe haber al menos ${Security.MIN_CARDS} cartas en el mazo.`);
      }

      const updatedDeck = deck.filter((card) => card.id !== cardId);
      tx.update(roomRef, { deck: updatedDeck });
    });
  },

  /**
   * Exporta el mazo actual a un archivo .json limpio generado en memoria.
   */
  exportDeckJSON(deck) {
    const payload = {
      game: 'QuienSaleVivoDelBar',
      version: '1.0',
      exportedAt: new Date().toISOString(),
      totalCards: deck.length,
      cards: deck.map((c) => ({ text: c.text }))
    };

    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json'
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'mazo_quien_sale_vivo.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  },

  /**
   * Lee, valida y reemplaza el mazo de la sala desde un archivo .json.
   */
  async importDeckJSON(roomId, file) {
    if (!file) throw new Error('No se seleccionó ningún archivo.');
    if (file.size > Security.MAX_FILE_SIZE_BYTES) {
      throw new Error('El archivo excede el límite permitido de 150 KB.');
    }

    const rawText = await file.text();
    const result = Security.validateAndSanitizeDeckJSON(file.size, rawText);
    if (!result.valid) {
      throw new Error(result.error);
    }

    const roomRef = doc(db, 'rooms', roomId);
    await updateDoc(roomRef, {
      deck: result.deck
    });

    return result.deck.length;
  }
};
