/**
 * Motor del Juego - ¿Quién sale vivo del bar?
 * Máquina de estados sincronizada en tiempo real con Cloud Firestore y transacciones.
 */

import {
  auth,
  db,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  runTransaction
} from './firebase-config.js';
import { createDefaultDeck, ROLE_IDS } from './default-deck.js';
import { Security } from './security.js';

const ROOM_CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function generateRoomCode() {
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += ROOM_CODE_CHARS[Math.floor(Math.random() * ROOM_CODE_CHARS.length)];
  }
  return code;
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Asigna los 3 roles a los 3 jugadores evitando que alguien repita
 * el mismo personaje 3 veces seguidas.
 */
function assignRolesAvoidingStreaks(players, playerOrder) {
  const validPermutations = [
    [ROLE_IDS[0], ROLE_IDS[1], ROLE_IDS[2]],
    [ROLE_IDS[0], ROLE_IDS[2], ROLE_IDS[1]],
    [ROLE_IDS[1], ROLE_IDS[0], ROLE_IDS[2]],
    [ROLE_IDS[1], ROLE_IDS[2], ROLE_IDS[0]],
    [ROLE_IDS[2], ROLE_IDS[0], ROLE_IDS[1]],
    [ROLE_IDS[2], ROLE_IDS[1], ROLE_IDS[0]]
  ];

  const shuffledPerms = shuffleArray(validPermutations);
  for (const perm of shuffledPerms) {
    const ok = playerOrder.every((uid, idx) => {
      const history = players[uid]?.roleHistory || [];
      if (history.length < 2) return true;
      const lastTwoSame =
        history[history.length - 1] === perm[idx] &&
        history[history.length - 2] === perm[idx];
      return !lastTwoSame;
    });
    if (ok) return perm;
  }
  return shuffledPerms[0];
}

export const GameEngine = {
  unsubscribeRoom: null,

  getCurrentUid() {
    return auth.currentUser?.uid || null;
  },

  async createRoom(rawPlayerName) {
    const uid = this.getCurrentUid();
    if (!uid) throw new Error('Sesión no autenticada.');

    const nameCheck = Security.validatePlayerName(rawPlayerName);
    if (!nameCheck.valid) throw new Error(nameCheck.error);

    let roomId = generateRoomCode();
    for (let attempt = 0; attempt < 5; attempt++) {
      const snap = await getDoc(doc(db, 'rooms', roomId));
      if (!snap.exists()) break;
      roomId = generateRoomCode();
    }

    const now = Date.now();
    const roomData = {
      roomId,
      hostUid: uid,
      status: 'waiting',
      phase: 'waiting',
      round: 0,
      targetScore: 5,
      debateDuration: 60,
      phaseEndsAt: null,
      createdAt: now,
      players: {
        [uid]: {
          uid,
          name: nameCheck.value,
          score: 0,
          roleId: null,
          roleHistory: [],
          connected: true,
          joinedAt: now
        }
      },
      playerOrder: [uid],
      currentPremise: null,
      votes: {},
      lastRoundWinner: null,
      lastRoundVotes: {},
      deck: createDefaultDeck()
    };

    await setDoc(doc(db, 'rooms', roomId), roomData);
    return roomId;
  },

  async joinRoom(rawRoomCode, rawPlayerName) {
    const uid = this.getCurrentUid();
    if (!uid) throw new Error('Sesión no autenticada.');

    const nameCheck = Security.validatePlayerName(rawPlayerName);
    if (!nameCheck.valid) throw new Error(nameCheck.error);

    const codeCheck = Security.validateRoomCode(rawRoomCode);
    if (!codeCheck.valid) throw new Error(codeCheck.error);

    const roomId = codeCheck.value;
    const roomRef = doc(db, 'rooms', roomId);

    await runTransaction(db, async (tx) => {
      const snap = await tx.get(roomRef);
      if (!snap.exists()) {
        throw new Error('No existe ninguna sala con ese código.');
      }

      const data = snap.data();
      const players = { ...(data.players || {}) };
      const playerOrder = [...(data.playerOrder || [])];

      if (players[uid]) {
        players[uid] = {
          ...players[uid],
          name: nameCheck.value,
          connected: true
        };
        tx.update(roomRef, { players });
        return;
      }

      if (data.status !== 'waiting') {
        throw new Error('La partida en esta sala ya comenzó.');
      }

      if (Object.keys(players).length >= 3) {
        throw new Error('La mesa ya está llena (3/3).');
      }

      players[uid] = {
        uid,
        name: nameCheck.value,
        score: 0,
        roleId: null,
        roleHistory: [],
        connected: true,
        joinedAt: Date.now()
      };
      playerOrder.push(uid);

      tx.update(roomRef, { players, playerOrder });
    });

    return roomId;
  },

  async leaveRoom(roomId) {
    const uid = this.getCurrentUid();
    if (!uid || !roomId) return;

    const roomRef = doc(db, 'rooms', roomId);
    const snap = await getDoc(roomRef);
    if (!snap.exists()) return;

    const data = snap.data();
    if (data.hostUid === uid) {
      await deleteDoc(roomRef);
      return;
    }

    await runTransaction(db, async (tx) => {
      const freshSnap = await tx.get(roomRef);
      if (!freshSnap.exists()) return;
      const fresh = freshSnap.data();
      const players = { ...(fresh.players || {}) };
      delete players[uid];
      const playerOrder = (fresh.playerOrder || []).filter((id) => id !== uid);
      tx.update(roomRef, { players, playerOrder });
    });
  },

  subscribeToRoom(roomId, onUpdate, onDeleted, onError) {
    if (this.unsubscribeRoom) {
      this.unsubscribeRoom();
      this.unsubscribeRoom = null;
    }

    const roomRef = doc(db, 'rooms', roomId);
    this.unsubscribeRoom = onSnapshot(
      roomRef,
      (snap) => {
        if (!snap.exists()) {
          onDeleted();
          return;
        }
        onUpdate(snap.data());
      },
      (err) => {
        onError(err);
      }
    );
  },

  stopListening() {
    if (this.unsubscribeRoom) {
      this.unsubscribeRoom();
      this.unsubscribeRoom = null;
    }
  },

  async updateSettings(roomId, targetScore, debateDuration) {
    const roomRef = doc(db, 'rooms', roomId);
    await updateDoc(roomRef, {
      targetScore: Number(targetScore),
      debateDuration: Number(debateDuration)
    });
  },

  async startRound(roomId) {
    const uid = this.getCurrentUid();
    const roomRef = doc(db, 'rooms', roomId);

    await runTransaction(db, async (tx) => {
      const snap = await tx.get(roomRef);
      if (!snap.exists()) throw new Error('La sala ya no existe.');
      const data = snap.data();

      if (data.hostUid !== uid) {
        throw new Error('Solo el anfitrión puede iniciar la ronda.');
      }

      const playerOrder = data.playerOrder || [];
      if (playerOrder.length !== 3) {
        throw new Error('Se necesitan exactamente 3 jugadores para abrir el bar.');
      }

      let deck = [...(data.deck || [])];
      if (deck.length < Security.MIN_CARDS) {
        throw new Error(`Se necesitan al menos ${Security.MIN_CARDS} cartas en el mazo.`);
      }

      let unused = deck.filter((c) => !c.used);
      if (unused.length === 0) {
        deck = deck.map((c) => ({ ...c, used: false }));
        unused = deck;
      }

      const chosenCard = unused[Math.floor(Math.random() * unused.length)];
      const updatedDeck = deck.map((c) =>
        c.id === chosenCard.id ? { ...c, used: true } : c
      );

      const assignedRoles = assignRolesAvoidingStreaks(data.players, playerOrder);
      const updatedPlayers = { ...data.players };
      playerOrder.forEach((pUid, idx) => {
        const prevHistory = updatedPlayers[pUid].roleHistory || [];
        updatedPlayers[pUid] = {
          ...updatedPlayers[pUid],
          roleId: assignedRoles[idx],
          roleHistory: [...prevHistory.slice(-4), assignedRoles[idx]]
        };
      });

      tx.update(roomRef, {
        status: 'playing',
        phase: 'dealing',
        round: (data.round || 0) + 1,
        phaseEndsAt: Date.now() + 4000,
        players: updatedPlayers,
        currentPremise: { id: chosenCard.id, text: chosenCard.text },
        votes: {},
        lastRoundWinner: null,
        lastRoundVotes: {},
        deck: updatedDeck
      });
    });
  },

  async advancePhase(roomId, expectedCurrentPhase, nextPhase, durationMs = null) {
    const uid = this.getCurrentUid();
    const roomRef = doc(db, 'rooms', roomId);

    await runTransaction(db, async (tx) => {
      const snap = await tx.get(roomRef);
      if (!snap.exists()) return;
      const data = snap.data();
      if (data.hostUid !== uid) return;
      if (data.phase !== expectedCurrentPhase) return;

      tx.update(roomRef, {
        phase: nextPhase,
        phaseEndsAt: durationMs ? Date.now() + durationMs : null
      });
    });
  },

  async castVote(roomId, targetUid) {
    const myUid = this.getCurrentUid();
    if (!myUid) throw new Error('Sesión no autenticada.');
    if (targetUid === myUid) throw new Error('No puedes votarte a ti mismo.');

    const roomRef = doc(db, 'rooms', roomId);

    await runTransaction(db, async (tx) => {
      const snap = await tx.get(roomRef);
      if (!snap.exists()) throw new Error('La sala ya no existe.');
      const data = snap.data();

      if (data.phase !== 'voting') {
        throw new Error('La votación no está activa en este momento.');
      }

      if (!data.players[myUid] || !data.players[targetUid]) {
        throw new Error('Jugador no válido en la sala.');
      }

      const votes = { ...(data.votes || {}), [myUid]: targetUid };
      const totalVotes = Object.keys(votes).length;

      if (totalVotes < 3) {
        tx.update(roomRef, { votes });
        return;
      }

      // Contar votos cuando los 3 jugadores ya votaron
      const tally = {};
      Object.values(votes).forEach((votedUid) => {
        tally[votedUid] = (tally[votedUid] || 0) + 1;
      });

      let winnerUid = null;
      for (const [candidateUid, count] of Object.entries(tally)) {
        if (count >= 2) {
          winnerUid = candidateUid;
          break;
        }
      }

      const updatedPlayers = { ...data.players };
      if (winnerUid && updatedPlayers[winnerUid]) {
        updatedPlayers[winnerUid] = {
          ...updatedPlayers[winnerUid],
          score: (updatedPlayers[winnerUid].score || 0) + 1
        };
      }

      const reachedTarget =
        winnerUid && updatedPlayers[winnerUid].score >= (data.targetScore || 5);

      tx.update(roomRef, {
        votes,
        players: updatedPlayers,
        lastRoundWinner: winnerUid,
        lastRoundVotes: votes,
        status: reachedTarget ? 'gameover' : 'playing',
        phase: reachedTarget ? 'gameover' : 'verdict',
        phaseEndsAt: reachedTarget ? null : Date.now() + 8000
      });
    });
  },

  async resetForRematch(roomId) {
    const uid = this.getCurrentUid();
    const roomRef = doc(db, 'rooms', roomId);

    await runTransaction(db, async (tx) => {
      const snap = await tx.get(roomRef);
      if (!snap.exists()) throw new Error('La sala ya no existe.');
      const data = snap.data();
      if (data.hostUid !== uid) throw new Error('Solo el anfitrión puede reiniciar.');

      const updatedPlayers = { ...data.players };
      Object.keys(updatedPlayers).forEach((pUid) => {
        updatedPlayers[pUid] = {
          ...updatedPlayers[pUid],
          score: 0,
          roleId: null,
          roleHistory: []
        };
      });

      tx.update(roomRef, {
        status: 'waiting',
        phase: 'waiting',
        round: 0,
        phaseEndsAt: null,
        players: updatedPlayers,
        currentPremise: null,
        votes: {},
        lastRoundWinner: null,
        lastRoundVotes: {}
      });
    });
  }
};
