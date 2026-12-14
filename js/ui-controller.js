/**
 * Controlador de Interfaz (UI) - ¿Quién sale vivo del bar?
 * Renderizado 100% seguro del DOM (solo textContent / createElement, cero innerHTML).
 */

import { initAuth } from './firebase-config.js';
import {
  CHARACTERS,
  CHARACTER_CATEGORIES,
  DEBATE_ROLES,
  getRoleLegend
} from './default-deck.js';
import { AudioFX } from './audio-fx.js';
import { DeckManager } from './deck-manager.js';
import { GameEngine } from './game-engine.js';

const CIRCUMFERENCE = 2 * Math.PI * 24; // r=24 -> ~150.8

const state = {
  roomId: null,
  roomData: null,
  timerInterval: null,
  hostPhaseTimeout: null,
  lastPhaseKey: null,
  lastPlayerCount: 0,
  lastTickSecond: null,
  lastVotesCount: 0,
  lastScores: {},
  lastAccusationId: null,
  lastAccusationResultId: null,
  lastPremiseAnimKey: null,
  editingCardId: null
};

const dom = {
  banner: document.getElementById('global-status-banner'),
  btnRoomPill: document.getElementById('btn-room-pill'),
  topbarRoomCode: document.getElementById('topbar-room-code'),
  btnMute: document.getElementById('btn-mute'),
  iconSoundOn: document.getElementById('icon-sound-on'),
  iconSoundOff: document.getElementById('icon-sound-off'),
  sliderMasterVolume: document.getElementById('slider-master-volume'),
  btnAudioMixer: document.getElementById('btn-audio-mixer'),
  audioMixerPopover: document.getElementById('audio-mixer-popover'),
  sliderSfxVolume: document.getElementById('slider-sfx-volume'),
  sliderMusicVolume: document.getElementById('slider-music-volume'),
  valSfxVolume: document.getElementById('val-sfx-volume'),
  valMusicVolume: document.getElementById('val-music-volume'),
  btnClearCache: document.getElementById('btn-clear-cache'),
  toastContainer: document.getElementById('toast-container'),

  // Vistas
  views: {
    lobby: document.getElementById('view-lobby'),
    waiting: document.getElementById('view-waiting'),
    game: document.getElementById('view-game'),
    gameover: document.getElementById('view-gameover')
  },

  // Lobby
  inputName: document.getElementById('input-player-name'),
  inputCode: document.getElementById('input-room-code'),
  btnCreateRoom: document.getElementById('btn-create-room'),
  btnJoinRoom: document.getElementById('btn-join-room'),
  btnOpenRulesLobby: document.getElementById('btn-open-rules-lobby'),

  // Waiting
  waitingLayout: document.querySelector('.waiting-layout'),
  waitingRoomCode: document.getElementById('waiting-room-code'),
  btnCopyCode: document.getElementById('btn-copy-code'),
  waitingSeats: document.getElementById('waiting-seats'),
  waitingSpectatorsInfo: document.getElementById('waiting-spectators-info'),
  waitingVotersList: document.getElementById('waiting-voters-list'),
  waitingHostConfig: document.getElementById('waiting-host-config'),
  waitingDeckCard: document.getElementById('waiting-deck-card'),
  selectTotalRounds: document.getElementById('select-total-rounds'),
  inputCustomRounds: document.getElementById('input-custom-rounds'),
  selectDebateDuration: document.getElementById('select-debate-duration'),
  chkAllowSpectators: document.getElementById('chk-allow-spectators'),
  btnStartGame: document.getElementById('btn-start-game'),
  btnLeaveWaiting: document.getElementById('btn-leave-waiting'),
  waitingDeckCount: document.getElementById('waiting-deck-count'),
  btnOpenDeckWaiting: document.getElementById('btn-open-deck-waiting'),

  // Game
  hudRoundLabel: document.getElementById('hud-round-label'),
  hudPhaseBadge: document.getElementById('hud-phase-badge'),
  hudScoreboard: document.getElementById('hud-scoreboard'),
  btnOpenRulesGame: document.getElementById('btn-open-rules-game'),
  btnOpenPenalty: document.getElementById('btn-open-penalty'),
  btnOpenDeckGame: document.getElementById('btn-open-deck-game'),
  gameDeckRemaining: document.getElementById('game-deck-remaining'),
  timerContainer: document.getElementById('timer-container'),
  timerSvgBox: document.getElementById('timer-svg-box'),
  timerProgressCircle: document.getElementById('timer-progress-circle'),
  timerSeconds: document.getElementById('timer-seconds'),
  premiseCard: document.querySelector('.premise-card'),
  premiseText: document.getElementById('premise-text'),
  phaseInstruction: document.getElementById('phase-instruction'),
  btnGoVoting: document.getElementById('btn-go-voting'),

  // Role Card
  stageGrid: document.querySelector('.stage-grid'),
  roleCardScene: document.getElementById('role-card-scene'),
  myRoleCard3d: document.getElementById('my-role-card-3d'),
  myRoleFront: document.getElementById('my-role-front'),
  myRoleCategory: document.getElementById('my-role-category'),
  myRoleStance: document.getElementById('my-role-stance'),
  myRoleTitle: document.getElementById('my-role-title'),
  myRoleBio: document.getElementById('my-role-bio'),
  myRoleContext: document.getElementById('my-role-context'),
  myRoleFocus: document.getElementById('my-role-focus'),

  // Table & Floating Action Modal
  tablePlayersGrid: document.getElementById('table-players-grid'),
  modalAction: document.getElementById('modal-action'),
  actionPanel: document.getElementById('action-panel'),

  // Game Over
  gameoverHeading: document.getElementById('gameover-heading'),
  podiumStandings: document.getElementById('podium-standings'),
  btnPlayAgain: document.getElementById('btn-play-again'),
  btnBackLobby: document.getElementById('btn-back-lobby'),

  // Deck Modal
  modalDeck: document.getElementById('modal-deck'),
  btnCloseDeckModal: document.getElementById('btn-close-deck-modal'),
  inputNewCard: document.getElementById('input-new-card'),
  btnAddCard: document.getElementById('btn-add-card'),
  btnExportDeck: document.getElementById('btn-export-deck'),
  inputImportDeck: document.getElementById('input-import-deck'),
  deckCardsList: document.getElementById('deck-cards-list'),

  // Edit Card Modal
  modalEditCard: document.getElementById('modal-edit-card'),
  btnCloseEditModal: document.getElementById('btn-close-edit-modal'),
  inputEditCardText: document.getElementById('input-edit-card-text'),
  btnSaveEditCard: document.getElementById('btn-save-edit-card'),

  // Rules & Accusation Modals
  modalRules: document.getElementById('modal-rules'),
  btnCloseRulesModal: document.getElementById('btn-close-rules-modal'),
  modalAccusePick: document.getElementById('modal-accuse-pick'),
  btnCloseAccusePick: document.getElementById('btn-close-accuse-pick'),
  accusePickList: document.getElementById('accuse-pick-list'),
  modalAccusation: document.getElementById('modal-accusation'),
  accusationSummary: document.getElementById('accusation-summary'),
  accusationProgress: document.getElementById('accusation-progress'),
  accusationOptions: document.getElementById('accusation-options')
};

function showToast(message, type = 'info') {
  const toast = document.createElement('div');
  toast.className = `toast-item ${type}`;
  toast.textContent = message;
  dom.toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 3400);
}

function showBanner(message, isError = false) {
  dom.banner.textContent = message;
  dom.banner.classList.toggle('error', isError);
  dom.banner.classList.remove('hidden');
}

function hideBanner() {
  dom.banner.classList.add('hidden');
}

function switchView(targetKey) {
  Object.entries(dom.views).forEach(([key, el]) => {
    el.classList.toggle('active', key === targetKey);
  });
}

function celebrateBurst(count = 42) {
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
  const canvas = document.createElement('canvas');
  canvas.className = 'confetti-canvas';
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  const colors = ['#dc2626', '#ef4444', '#f4f4f5', '#a1a1aa'];
  const particles = Array.from({ length: count }, () => ({
    x: canvas.width * (0.3 + Math.random() * 0.4),
    y: canvas.height * 0.45,
    vx: (Math.random() - 0.5) * 14,
    vy: -Math.random() * 13 - 4,
    size: 4 + Math.random() * 5,
    color: colors[Math.floor(Math.random() * colors.length)],
    alpha: 1,
    rot: Math.random() * Math.PI * 2,
    vRot: (Math.random() - 0.5) * 0.25
  }));

  let frame = 0;
  const tick = () => {
    frame += 1;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let alive = false;
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.42;
      p.rot += p.vRot;
      p.alpha -= 0.014;
      if (p.alpha > 0) {
        alive = true;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        ctx.restore();
      }
    });
    if (alive && frame < 110) {
      requestAnimationFrame(tick);
    } else {
      canvas.remove();
    }
  };
  requestAnimationFrame(tick);
}

function clearTimers() {
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }
  if (state.hostPhaseTimeout) {
    clearTimeout(state.hostPhaseTimeout);
    state.hostPhaseTimeout = null;
  }
  state.lastTickSecond = null;
}

function copyRoomCode() {
  if (!state.roomId) return;
  AudioFX.playClick();
  navigator.clipboard?.writeText(state.roomId).then(
    () => {
      showToast(`Código ${state.roomId} copiado`, 'success');
      if (dom.btnCopyCode) {
        dom.btnCopyCode.textContent = '¡Copiado!';
        setTimeout(() => {
          dom.btnCopyCode.textContent = 'Copiar código';
        }, 1500);
      }
    },
    () => showToast('No se pudo copiar al portapapeles', 'error')
  );
}

function setPowerBarFill(inputEl, pct) {
  inputEl.style.setProperty('--val', `${pct}%`);
}

function updateAudioUI() {
  const { muted, master, sfx, music } = AudioFX.getVolumes();
  const isEffectivelyMuted = muted || master <= 0;
  dom.iconSoundOn.classList.toggle('hidden', isEffectivelyMuted);
  dom.iconSoundOff.classList.toggle('hidden', !isEffectivelyMuted);

  const masterPct = muted ? 0 : Math.round(master * 100);
  const sfxPct = Math.round(sfx * 100);
  const musicPct = Math.round(music * 100);

  dom.sliderMasterVolume.value = String(masterPct);
  setPowerBarFill(dom.sliderMasterVolume, masterPct);

  dom.sliderSfxVolume.value = String(sfxPct);
  setPowerBarFill(dom.sliderSfxVolume, sfxPct);
  dom.valSfxVolume.textContent = `${sfxPct}%`;

  dom.sliderMusicVolume.value = String(musicPct);
  setPowerBarFill(dom.sliderMusicVolume, musicPct);
  dom.valMusicVolume.textContent = `${musicPct}%`;
}

/* ==========================================================================
   RENDERIZADO DE VISTAS
   ========================================================================== */

function renderWaitingView(room) {
  const myUid = GameEngine.getCurrentUid();
  const isHost = room.hostUid === myUid;
  const isSpectator = Boolean(room.spectators?.[myUid]);
  const order = room.playerOrder || [];
  const spectatorCount = Object.keys(room.spectators || {}).length;

  dom.waitingRoomCode.textContent = room.roomId;
  dom.waitingDeckCount.textContent = String((room.deck || []).length);

  if (room.allowSpectators) {
    dom.waitingSpectatorsInfo.classList.remove('hidden');
    dom.waitingSpectatorsInfo.textContent = isSpectator
      ? `Votantes en sala: ${spectatorCount} · Entraste como votante`
      : `Votantes permitidos · Conectados: ${spectatorCount}`;
  } else {
    dom.waitingSpectatorsInfo.classList.add('hidden');
  }

  // Lista de votantes con opción de expulsar para el anfitrión
  if (isHost && spectatorCount > 0) {
    dom.waitingVotersList.classList.remove('hidden');
    const voterChips = Object.values(room.spectators || {}).map((sp) => {
      const chip = document.createElement('span');
      chip.className = 'voter-chip';

      const vName = document.createElement('span');
      vName.textContent = sp.name;

      const kickBtn = document.createElement('button');
      kickBtn.type = 'button';
      kickBtn.className = 'voter-kick-x';
      kickBtn.title = `Eliminar a ${sp.name}`;
      kickBtn.textContent = '×';
      kickBtn.addEventListener('click', async () => {
        AudioFX.playClick();
        try {
          await GameEngine.kickParticipant(room.roomId, sp.uid);
          showToast(`${sp.name} fue eliminado de la sala`, 'info');
        } catch (err) {
          AudioFX.playError();
          showToast(err.message, 'error');
        }
      });

      chip.append(vName, kickBtn);
      return chip;
    });
    dom.waitingVotersList.replaceChildren(...voterChips);
  } else {
    dom.waitingVotersList.classList.add('hidden');
  }

  // Solo el anfitrión ve la configuración de la partida y el gestor de mazo
  dom.waitingHostConfig.classList.toggle('hidden', !isHost);
  dom.waitingDeckCard.classList.toggle('hidden', !isHost);
  dom.waitingLayout.classList.toggle('single-column', !isHost);
  dom.btnStartGame.classList.toggle('hidden', !isHost);

  if (order.length > state.lastPlayerCount && state.lastPlayerCount > 0) {
    AudioFX.playDeal();
  }
  state.lastPlayerCount = order.length;

  // Renderizar 3 asientos
  const seatNodes = [];
  for (let i = 0; i < 3; i++) {
    const pUid = order[i];
    const player = pUid ? room.players[pUid] : null;

    const seat = document.createElement('div');
    seat.className = player ? 'bar-seat occupied seat-occupied' : 'bar-seat';

    const avatar = document.createElement('div');
    avatar.className = 'seat-avatar';
    avatar.textContent = player ? String(i + 1) : '-';

    const name = document.createElement('div');
    name.className = 'seat-name';
    name.textContent = player ? player.name : `Asiento ${i + 1}`;

    const badge = document.createElement('span');
    if (player && player.uid === room.hostUid) {
      badge.className = 'seat-badge host';
      badge.textContent = 'Anfitrión';
    } else if (player) {
      badge.className = 'seat-badge';
      badge.textContent = player.uid === myUid ? 'Tú' : 'Listo';
    } else {
      badge.className = 'seat-badge';
      badge.textContent = 'Vacío';
    }

    seat.append(avatar, name, badge);

    if (isHost && player && player.uid !== room.hostUid) {
      const kickBtn = document.createElement('button');
      kickBtn.type = 'button';
      kickBtn.className = 'seat-kick-btn';
      kickBtn.setAttribute('aria-label', `Expulsar a ${player.name}`);
      kickBtn.title = `Expulsar a ${player.name}`;
      kickBtn.textContent = 'X';
      kickBtn.addEventListener('click', async () => {
        AudioFX.playClick();
        try {
          await GameEngine.kickParticipant(room.roomId, player.uid);
          showToast(`${player.name} fue eliminado de la sala`, 'info');
        } catch (err) {
          AudioFX.playError();
          showToast(err.message, 'error');
        }
      });
      seat.appendChild(kickBtn);
    }

    seatNodes.push(seat);
  }
  dom.waitingSeats.replaceChildren(...seatNodes);

  // Configuración de partida (solo host)
  const deckLen = Math.max(1, (room.deck || []).length);
  const currentRounds = Math.min(room.totalRounds || 10, deckLen);
  const isPreset = [5, 10, 15].includes(currentRounds);
  dom.inputCustomRounds.max = String(deckLen);
  if (isPreset && dom.selectTotalRounds.value !== 'custom') {
    dom.selectTotalRounds.value = String(currentRounds);
    dom.inputCustomRounds.classList.add('hidden');
  } else {
    dom.selectTotalRounds.value = 'custom';
    dom.inputCustomRounds.classList.remove('hidden');
    if (document.activeElement !== dom.inputCustomRounds) {
      dom.inputCustomRounds.value = String(currentRounds);
    }
  }
  dom.selectDebateDuration.value = String(room.debateDuration ?? 60);
  dom.chkAllowSpectators.checked = Boolean(room.allowSpectators);
  dom.selectTotalRounds.disabled = !isHost;
  dom.inputCustomRounds.disabled = !isHost;
  dom.selectDebateDuration.disabled = !isHost;
  dom.chkAllowSpectators.disabled = !isHost;

  const readyToStart = order.length === 3 && (room.deck || []).length >= 5;
  dom.btnStartGame.disabled = !isHost || !readyToStart;
  if (order.length < 3) {
    dom.btnStartGame.textContent = `Esperando jugadores · ${order.length}/3`;
  } else {
    dom.btnStartGame.textContent = 'Abrir el Bar';
  }
}

function renderGameView(room) {
  const myUid = GameEngine.getCurrentUid();
  const isHost = room.hostUid === myUid;
  const isSpectator = Boolean(room.spectators?.[myUid]);
  const order = room.playerOrder || [];
  const deck = room.deck || [];
  const remainingCards = deck.filter((c) => !c.used).length;

  const totalQ = Math.min(room.totalRounds || 10, deck.length || 10);
  dom.hudRoundLabel.textContent = isSpectator
    ? `Pregunta ${room.round} de ${totalQ} · Votante`
    : `Pregunta ${room.round} de ${totalQ}`;
  dom.gameDeckRemaining.textContent = String(remainingCards);
  dom.btnOpenDeckGame.classList.toggle('hidden', isSpectator);

  dom.roleCardScene.classList.toggle('hidden', isSpectator);
  dom.stageGrid.classList.toggle('spectator-mode', isSpectator);

  const phaseLabels = {
    dealing: 'Repartiendo Roles',
    premise: 'Premisa en Mesa',
    debate: 'Debate en la Barra',
    voting: 'Votación Secreta',
    verdict: 'Veredicto'
  };
  dom.hudPhaseBadge.textContent = phaseLabels[room.phase] || room.phase;

  // Marcador superior con animación al subir puntos
  const scoreChips = order.map((uid) => {
    const p = room.players[uid];
    const currentScore = p.score || 0;
    const prevScore = state.lastScores[uid];
    const gained = typeof prevScore === 'number' && currentScore > prevScore;
    state.lastScores[uid] = currentScore;

    const chip = document.createElement('div');
    chip.className = uid === myUid ? 'score-chip is-me' : 'score-chip';
    if (gained) chip.classList.add('score-pop');

    const nameSpan = document.createElement('span');
    nameSpan.textContent = p.name;

    const ptsSpan = document.createElement('span');
    ptsSpan.className = 'score-chip-pts';
    ptsSpan.textContent = String(currentScore);

    chip.append(nameSpan, ptsSpan);
    return chip;
  });
  dom.hudScoreboard.replaceChildren(...scoreChips);

  // Tu carta de rol (clasificación, postura, título y leyenda dinámica según el rol)
  const myPlayer = room.players[myUid];
  const myRole = myPlayer?.roleId ? CHARACTERS[myPlayer.roleId] : null;
  const myStanceId = myPlayer?.stanceId || 'favor';
  const myStance = DEBATE_ROLES[myStanceId];
  if (myRole) {
    const cat = CHARACTER_CATEGORIES[myRole.category];
    dom.myRoleFront.dataset.role = myRole.category || myRole.id;
    dom.myRoleFront.dataset.stance = myStanceId;
    if (dom.myRoleCategory) {
      dom.myRoleCategory.textContent = cat ? cat.label : 'Tu Personaje';
    }
    if (dom.myRoleStance) {
      dom.myRoleStance.textContent = myStance ? myStance.label : '-';
      dom.myRoleStance.className = `stance-badge stance-${myStanceId}`;
    }
    dom.myRoleTitle.textContent = myRole.title;
    if (dom.myRoleBio) {
      dom.myRoleBio.textContent = myRole.bio || myRole.subtitle || '';
    }
    const legend = getRoleLegend(myRole, myStanceId, room.currentPremise);
    if (dom.myRoleContext) {
      if (room.phase !== 'dealing' && legend.context) {
        dom.myRoleContext.textContent = `Contexto: ${legend.context}`;
        dom.myRoleContext.classList.remove('hidden');
      } else {
        dom.myRoleContext.classList.add('hidden');
      }
    }
    dom.myRoleFocus.textContent = legend.acting;
  }

  // Tarjetas de los 3 jugadores en mesa (personaje + rol de debate)
  const tableCards = order.map((uid) => {
    const p = room.players[uid];
    const role = p.roleId ? CHARACTERS[p.roleId] : null;
    const stanceId = p.stanceId || null;
    const stance = stanceId ? DEBATE_ROLES[stanceId] : null;
    const card = document.createElement('article');
    card.className = `table-player-card ${role ? `role-${role.category || role.id}` : ''}`;

    if (room.phase === 'verdict' && room.lastRoundWinner === uid) {
      card.classList.add('winner-highlight');
    }

    const head = document.createElement('div');
    head.className = 'table-player-head';

    const pName = document.createElement('span');
    pName.className = 'table-player-name';
    pName.textContent = uid === myUid ? `${p.name} · Tú` : p.name;

    const pPts = document.createElement('span');
    pPts.className = 'score-chip-pts';
    pPts.textContent = `${p.score || 0} pts`;

    head.append(pName, pPts);

    const pRoleRow = document.createElement('div');
    pRoleRow.className = 'table-player-role-row';

    const pRole = document.createElement('div');
    pRole.className = 'table-player-role';
    pRole.textContent =
      room.phase === 'dealing'
        ? 'Identidad oculta...'
        : role
          ? role.title
          : '-';

    pRoleRow.appendChild(pRole);

    if (room.phase !== 'dealing' && stance) {
      const pStance = document.createElement('span');
      pStance.className = `stance-badge stance-${stanceId}`;
      pStance.textContent = stance.label;
      pRoleRow.appendChild(pStance);
    }

    card.append(head, pRoleRow);
    return card;
  });
  dom.tablePlayersGrid.replaceChildren(...tableCards);

  // Premisa e instrucciones
  if (room.phase === 'dealing') {
    dom.premiseText.textContent = 'Barajando personalidades históricas...';
    dom.phaseInstruction.textContent = 'Prepárate para defender lo indefendible.';
    dom.btnGoVoting.classList.add('hidden');
  } else {
    dom.premiseText.textContent = room.currentPremise?.text || '';
  }

  // Botón de penalización disponible para los 3 jugadores en premisa/debate sin acusación activa
  if (dom.btnOpenPenalty) {
    const canAccuse =
      !isSpectator &&
      (room.phase === 'premise' || room.phase === 'debate') &&
      !room.accusation?.active;
    dom.btnOpenPenalty.classList.toggle('hidden', !canAccuse);
  }

  // Manejar transiciones de fase (animaciones + timers + pausa por acusación)
  const phaseKey = `${room.round}_${room.phase}_${Boolean(room.accusation?.active)}_${room.phaseEndsAt || 0}`;
  if (state.lastPhaseKey !== phaseKey) {
    state.lastPhaseKey = phaseKey;
    clearTimers();
    if (!room.accusation?.active) {
      onPhaseEntered(room, isHost);
    }
  }

  // Renderizado continuo del panel de acción en voting / verdict
  renderActionPanel(room);

  // Alarma de acusación y resultado
  renderAccusationOverlay(room);
}

function onPhaseEntered(room, isHost) {
  dom.timerContainer.classList.add('hidden');
  dom.btnGoVoting.classList.add('hidden');
  dom.premiseCard?.classList.remove('urgent');

  if (room.phase === 'dealing') {
    state.lastVotesCount = 0;
    dom.myRoleCard3d.classList.remove('is-flipped');
    dom.myRoleFront.classList.remove('role-shine');
    dom.myRoleCard3d.classList.add('animate-deal-shake');
    AudioFX.playDeal();

    setTimeout(() => {
      dom.myRoleCard3d.classList.remove('animate-deal-shake');
      dom.myRoleCard3d.classList.add('is-flipped');
      dom.myRoleFront.classList.add('role-shine');
      AudioFX.playCardFlip();
    }, 1000);

    if (isHost) {
      state.hostPhaseTimeout = setTimeout(() => {
        GameEngine.advancePhase(room.roomId, 'dealing', 'premise', 5000);
      }, 4000);
    }
    return;
  }

  dom.myRoleCard3d.classList.add('is-flipped');

  if (room.phase === 'premise') {
    const premiseAnimKey = `${room.round}_premise`;
    if (state.lastPremiseAnimKey !== premiseAnimKey) {
      state.lastPremiseAnimKey = premiseAnimKey;
      dom.premiseText.classList.remove('animate-premise-drop');
      void dom.premiseText.offsetWidth;
      dom.premiseText.classList.add('animate-premise-drop');
      AudioFX.playDeal();
    }
    dom.phaseInstruction.textContent = 'Lee la premisa y asume tu papel.';

    if (isHost) {
      const remaining = room.phaseEndsAt
        ? Math.max(500, room.phaseEndsAt - Date.now())
        : 5000;
      state.hostPhaseTimeout = setTimeout(() => {
        const durationMs =
          room.debateDuration > 0 ? room.debateDuration * 1000 : null;
        GameEngine.advancePhase(room.roomId, 'premise', 'debate', durationMs);
      }, remaining);
    }
    return;
  }

  if (room.phase === 'debate') {
    dom.phaseInstruction.textContent = '¡Debatan! Ataca las hipocresías de los demás.';
    if (isHost) {
      dom.btnGoVoting.classList.remove('hidden');
    }

    if (room.debateDuration > 0 && room.phaseEndsAt) {
      dom.timerContainer.classList.remove('hidden');
      startCountdownTimer(room.debateDuration, room.phaseEndsAt, () => {
        if (isHost) {
          GameEngine.advancePhase(room.roomId, 'debate', 'voting', null);
        }
      });
    }
    return;
  }

  if (room.phase === 'voting') {
    state.lastVotesCount = Object.keys(room.votes || {}).length;
    dom.phaseInstruction.textContent = 'Vota en secreto por quien mejor defendió su papel.';
    AudioFX.playVotingBell();
    return;
  }

  if (room.phase === 'verdict') {
    dom.phaseInstruction.textContent = 'Veredicto de la ronda';
    dom.actionPanel.classList.remove('shake-tie', 'modal-voted-flash');
    if (room.lastRoundWinner) {
      AudioFX.playWinChord();
      celebrateBurst(40);
    } else {
      AudioFX.playError();
      void dom.actionPanel.offsetWidth;
      dom.actionPanel.classList.add('shake-tie');
    }
  }
}

function startCountdownTimer(totalSeconds, endsAt, onComplete) {
  const update = () => {
    const remainingMs = Math.max(0, endsAt - Date.now());
    const secs = Math.ceil(remainingMs / 1000);
    dom.timerSeconds.textContent = String(secs);

    const ratio = Math.max(0, Math.min(1, remainingMs / (totalSeconds * 1000)));
    dom.timerProgressCircle.style.strokeDashoffset = String(
      CIRCUMFERENCE * (1 - ratio)
    );

    const isUrgent = secs <= 10 && secs > 0;
    dom.timerProgressCircle.classList.toggle('urgent', isUrgent);
    dom.timerSvgBox.classList.toggle('timer-urgent', isUrgent);
    dom.premiseCard?.classList.toggle('urgent', isUrgent);

    if (secs <= 5 && secs > 0 && state.lastTickSecond !== secs) {
      state.lastTickSecond = secs;
      AudioFX.playTick(secs <= 3);
      if (secs === 5) AudioFX.vibrate([50, 50, 100]);
    }

    if (remainingMs <= 0) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
      onComplete();
    }
  };

  update();
  state.timerInterval = setInterval(update, 250);
}

function renderActionPanel(room) {
  const myUid = GameEngine.getCurrentUid();
  const isHost = room.hostUid === myUid;
  const isSpectator = Boolean(room.spectators?.[myUid]);

  if (room.phase !== 'voting' && room.phase !== 'verdict') {
    dom.modalAction.classList.add('hidden');
    return;
  }

  dom.modalAction.classList.remove('hidden');

  if (room.phase === 'voting') {
    const votes = room.votes || {};
    const myVote = votes[myUid];
    const votesCount = Object.keys(votes).length;
    if (votesCount > state.lastVotesCount) {
      AudioFX.playIncomingVote();
    }
    state.lastVotesCount = votesCount;
    const expectedVotes =
      (room.playerOrder || []).length + Object.keys(room.spectators || {}).length;

    const title = document.createElement('h3');
    title.id = 'modal-action-title';
    title.className = 'modal-title';
    title.textContent = myVote
      ? 'Tu voto ha sido sellado'
      : '¿Quién sobrevivió mejor al debate?';

    const subtitle = document.createElement('p');
    subtitle.className = 'hero-subtitle';
    subtitle.textContent = `${votesCount}/${expectedVotes} votos listos...`;

    const progressTrack = document.createElement('div');
    progressTrack.className = 'vote-progress-track';
    const progressFill = document.createElement('div');
    progressFill.className = 'vote-progress-fill';
    const pct = expectedVotes > 0 ? Math.min(100, Math.round((votesCount / expectedVotes) * 100)) : 0;
    progressFill.style.width = `${pct}%`;
    progressTrack.appendChild(progressFill);

    const grid = document.createElement('div');
    grid.className = 'vote-options-grid';

    const candidates = isSpectator
      ? room.playerOrder || []
      : (room.playerOrder || []).filter((uid) => uid !== myUid);

    candidates.forEach((targetUid) => {
      const targetPlayer = room.players[targetUid];
      const role = targetPlayer?.roleId ? CHARACTERS[targetPlayer.roleId] : null;
      const stance = targetPlayer?.stanceId ? DEBATE_ROLES[targetPlayer.stanceId] : null;

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className =
        myVote === targetUid
          ? 'vote-candidate-btn selected'
          : 'vote-candidate-btn';
      btn.disabled = Boolean(myVote);

      const nameEl = document.createElement('strong');
      nameEl.textContent = targetPlayer?.name || 'Jugador';

      const roleEl = document.createElement('span');
      roleEl.className = 'form-label';
      roleEl.textContent = role
        ? stance
          ? `${role.title} · ${stance.label}`
          : role.title
        : '';

      btn.append(nameEl, roleEl);

      if (myVote === targetUid) {
        const stamp = document.createElement('span');
        stamp.className = 'vote-stamp-badge vote-stamp';
        stamp.textContent = 'VOTO REGISTRADO';
        btn.appendChild(stamp);
      }

      btn.addEventListener('click', async () => {
        try {
          AudioFX.playVote();
          dom.actionPanel.classList.remove('modal-voted-flash');
          void dom.actionPanel.offsetWidth;
          dom.actionPanel.classList.add('modal-voted-flash');
          await GameEngine.castVote(room.roomId, targetUid);
        } catch (err) {
          AudioFX.playError();
          showToast(err.message, 'error');
        }
      });

      grid.appendChild(btn);
    });

    dom.actionPanel.replaceChildren(title, subtitle, progressTrack, grid);
    return;
  }

  // Fase verdict (espera a que el anfitrión presione Siguiente Tarjeta)
  const winnerUid = room.lastRoundWinner;
  const winner = winnerUid ? room.players[winnerUid] : null;

  const title = document.createElement('h3');
  title.id = 'modal-action-title';
  title.className = 'modal-title';
  title.textContent = winner
    ? `${winner.name} gana +1 punto`
    : 'Empate: nadie suma puntos en esta ronda';

  const list = document.createElement('div');
  list.className = 'verdict-votes-list';

  const votesEntries = Object.entries(room.lastRoundVotes || {});
  votesEntries.forEach(([voterUid, targetUid], idx) => {
    const row = document.createElement('div');
    row.className = 'verdict-vote-row vote-reveal-item';
    row.style.animationDelay = `${idx * 0.4}s`;

    const voterName =
      room.players[voterUid]?.name ||
      room.spectators?.[voterUid]?.name ||
      'Participante';

    const left = document.createElement('span');
    left.textContent = `${voterName} votó por`;

    const right = document.createElement('strong');
    right.textContent = room.players[targetUid]?.name || 'Jugador';

    row.append(left, right);
    list.appendChild(row);
  });

  const nodes = [title, list];

  if (isHost) {
    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.className = 'btn btn-primary btn-full';
    nextBtn.textContent = 'Siguiente Tarjeta';
    nextBtn.addEventListener('click', async () => {
      AudioFX.playClick();
      nextBtn.disabled = true;
      try {
        await GameEngine.startRound(room.roomId);
      } catch (err) {
        AudioFX.playError();
        showToast(err.message, 'error');
        nextBtn.disabled = false;
      }
    });
    nodes.push(nextBtn);
  } else {
    const waitNote = document.createElement('p');
    waitNote.className = 'hero-subtitle';
    waitNote.textContent = 'Esperando a que el anfitrión pase a la siguiente tarjeta...';
    nodes.push(waitNote);
  }

  dom.actionPanel.replaceChildren(...nodes);
}

function renderAccusationOverlay(room) {
  const acc = room.accusation;
  const myUid = GameEngine.getCurrentUid();

  // Notificar resultado cuando termina una acusación
  const res = room.lastAccusationResult;
  if (res?.id && res.id !== state.lastAccusationResultId) {
    state.lastAccusationResultId = res.id;
    const penalizedName = room.players?.[res.penalizedUid]?.name || 'Jugador';
    if (res.approved) {
      AudioFX.playError();
      showToast(`¡Acusación aprobada! ${penalizedName} pierde 1 punto.`, 'error');
    } else {
      AudioFX.playError();
      showToast(`¡Acusación sin respaldo! ${penalizedName} pierde 1 punto.`, 'error');
    }
  }

  if (!acc?.active) {
    dom.modalAccusation.classList.add('hidden');
    state.lastAccusationId = null;
    return;
  }

  // Alarma al abrirse por primera vez
  if (state.lastAccusationId !== acc.id) {
    state.lastAccusationId = acc.id;
    dom.modalAccusePick.classList.add('hidden');
    AudioFX.playError();
    if (navigator.vibrate) navigator.vibrate([80, 60, 120]);
  }

  dom.modalAccusation.classList.remove('hidden');

  const accuserName = room.players?.[acc.accuserUid]?.name || 'Jugador';
  const targetName = room.players?.[acc.targetUid]?.name || 'Jugador';
  dom.accusationSummary.textContent = `${accuserName} acusa a ${targetName} de romper una regla. Voten a quién acusan:`;

  const votes = acc.votes || {};
  const votesCount = Object.keys(votes).length;
  const expected = (room.playerOrder || []).length;
  dom.accusationProgress.textContent = `${votesCount}/${expected} votos listos...`;

  const isPlayer = Boolean(room.players?.[myUid]);
  const myVote = votes[myUid];

  if (!isPlayer) {
    const info = document.createElement('p');
    info.className = 'hero-subtitle';
    info.textContent = 'Los 3 jugadores están votando la penalización...';
    dom.accusationOptions.replaceChildren(info);
    return;
  }

  const buttons = (room.playerOrder || []).map((uid) => {
    const p = room.players[uid];
    const role = p?.roleId ? CHARACTERS[p.roleId] : null;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className =
      myVote === uid ? 'vote-candidate-btn selected' : 'vote-candidate-btn';
    btn.disabled = Boolean(myVote);

    const nameEl = document.createElement('strong');
    nameEl.textContent =
      uid === acc.targetUid ? `${p.name} · Acusado` : p.name;

    const roleEl = document.createElement('span');
    roleEl.className = 'form-label';
    roleEl.textContent = role ? role.title : '';

    btn.append(nameEl, roleEl);

    if (myVote === uid) {
      const stamp = document.createElement('span');
      stamp.className = 'vote-stamp-badge vote-stamp';
      stamp.textContent = 'MARCADO';
      btn.appendChild(stamp);
    }

    btn.addEventListener('click', async () => {
      try {
        AudioFX.playVote();
        await GameEngine.castAccusationVote(state.roomId, uid);
      } catch (err) {
        showToast(err.message, 'error');
      }
    });

    return btn;
  });

  dom.accusationOptions.replaceChildren(...buttons);
}

function renderGameOverView(room) {
  clearTimers();
  AudioFX.playVictoryFanfare();
  celebrateBurst(75);
  setTimeout(() => celebrateBurst(50), 450);

  const myUid = GameEngine.getCurrentUid();
  const isHost = room.hostUid === myUid;

  const sortedPlayers = (room.playerOrder || [])
    .map((uid) => room.players[uid])
    .filter(Boolean)
    .sort((a, b) => (b.score || 0) - (a.score || 0));

  const topScore = sortedPlayers[0]?.score || 0;
  const topWinners = sortedPlayers.filter((p) => (p.score || 0) === topScore);
  dom.gameoverHeading.textContent =
    topWinners.length > 1
      ? `Empate · ${topWinners.map((p) => p.name).join(' y ')}`
      : sortedPlayers[0]?.name || 'Ganador';

  const rows = sortedPlayers.map((p, idx) => {
    const row = document.createElement('div');
    row.className = idx === 0 ? 'standing-row first' : 'standing-row';

    const left = document.createElement('span');
    left.textContent = `${idx + 1}. ${p.name}`;

    const right = document.createElement('strong');
    right.className = 'score-chip-pts';
    right.textContent = `${p.score || 0} pts`;

    row.append(left, right);
    return row;
  });

  dom.podiumStandings.replaceChildren(...rows);
  dom.btnPlayAgain.classList.toggle('hidden', !isHost);
}

function renderDeckModalList() {
  const deck = state.roomData?.deck || [];
  const items = deck.map((card) => {
    const row = document.createElement('div');
    row.className = card.used ? 'deck-item used' : 'deck-item';

    const text = document.createElement('p');
    text.className = 'deck-item-text';
    text.textContent = card.text;

    const actions = document.createElement('div');
    actions.className = 'deck-item-actions';

    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.className = 'btn btn-secondary btn-sm';
    editBtn.textContent = 'Editar';
    editBtn.addEventListener('click', () => {
      state.editingCardId = card.id;
      dom.inputEditCardText.value = card.text;
      dom.modalEditCard.classList.remove('hidden');
    });

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'btn btn-danger btn-sm';
    delBtn.textContent = 'Borrar';
    delBtn.addEventListener('click', async () => {
      try {
        await DeckManager.deleteCard(state.roomId, card.id);
        showToast('Carta eliminada', 'info');
      } catch (err) {
        showToast(err.message, 'error');
      }
    });

    actions.append(editBtn, delBtn);
    row.append(text, actions);
    return row;
  });

  dom.deckCardsList.replaceChildren(...items);
}

/* ==========================================================================
   SUSCRIPCIÓN A SALA Y EVENTOS
   ========================================================================== */

function enterRoom(roomId) {
  state.roomId = roomId;
  state.lastPhaseKey = null;
  state.lastPlayerCount = 0;

  dom.topbarRoomCode.textContent = roomId;
  dom.btnRoomPill.classList.add('hidden');

  GameEngine.subscribeToRoom(
    roomId,
    (roomData) => {
      const myUid = GameEngine.getCurrentUid();
      const stillInRoom =
        Boolean(roomData.players?.[myUid]) || Boolean(roomData.spectators?.[myUid]);
      if (!stillInRoom) {
        AudioFX.playError();
        exitToLobby('Fuiste retirado de la sala por el anfitrión.');
        return;
      }

      state.roomData = roomData;
      AudioFX.setMusicMode(roomData.status === 'playing' ? 'game' : 'menu');

      const showPillInGame =
        roomData.status === 'playing' && Boolean(roomData.allowSpectators);
      dom.btnRoomPill.classList.toggle('hidden', !showPillInGame);

      if (roomData.status === 'waiting') {
        switchView('waiting');
        renderWaitingView(roomData);
      } else if (roomData.status === 'gameover') {
        dom.modalAction.classList.add('hidden');
        switchView('gameover');
        renderGameOverView(roomData);
      } else {
        switchView('game');
        renderGameView(roomData);
      }

      if (!dom.modalDeck.classList.contains('hidden')) {
        renderDeckModalList();
      }
    },
    () => {
      exitToLobby('La sala fue cerrada por el anfitrión.');
    },
    (err) => {
      showToast(`Error de sincronización: ${err.message}`, 'error');
    }
  );
}

function exitToLobby(notice = null) {
  clearTimers();
  GameEngine.stopListening();
  AudioFX.setMusicMode('menu');
  state.roomId = null;
  state.roomData = null;
  state.lastPhaseKey = null;
  state.lastScores = {};
  dom.btnRoomPill.classList.add('hidden');
  dom.modalAction.classList.add('hidden');
  dom.modalDeck.classList.add('hidden');
  dom.modalEditCard.classList.add('hidden');
  switchView('lobby');
  if (notice) showToast(notice, 'info');
}

function setupTiltEffect() {
  const card = dom.myRoleCard3d;
  card.addEventListener('mousemove', (e) => {
    if (!card.classList.contains('is-flipped')) return;
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `rotateY(180deg) rotateX(${(-y * 8).toFixed(2)}deg) rotateZ(${(x * 3).toFixed(2)}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    if (card.classList.contains('is-flipped')) {
      card.style.transform = '';
    }
  });
}

function bindEvents() {
  updateAudioUI();

  // Desbloquear AudioContext e iniciar música en la primera interacción del usuario
  const unlockAudio = () => {
    AudioFX.unlockAndStartMusic();
    document.removeEventListener('pointerdown', unlockAudio);
    document.removeEventListener('keydown', unlockAudio);
  };
  document.addEventListener('pointerdown', unlockAudio, { passive: true });
  document.addEventListener('keydown', unlockAudio, { passive: true });

  dom.btnMute.addEventListener('click', () => {
    const muted = AudioFX.toggleMute();
    updateAudioUI();
    if (!muted) AudioFX.playClick();
  });

  dom.sliderMasterVolume.addEventListener('input', (e) => {
    const pct = Number(e.target.value);
    AudioFX.setMasterVolume(pct / 100);
    updateAudioUI();
  });

  dom.sliderSfxVolume.addEventListener('input', (e) => {
    const pct = Number(e.target.value);
    AudioFX.setSfxVolume(pct / 100);
    updateAudioUI();
  });

  dom.sliderMusicVolume.addEventListener('input', (e) => {
    const pct = Number(e.target.value);
    AudioFX.setMusicVolume(pct / 100);
    updateAudioUI();
  });

  dom.btnAudioMixer.addEventListener('click', (e) => {
    e.stopPropagation();
    dom.audioMixerPopover.classList.toggle('hidden');
  });

  dom.btnClearCache.addEventListener('click', async () => {
    AudioFX.playClick();
    dom.btnClearCache.disabled = true;
    showToast('Limpiando caché y actualizando...', 'info');
    try {
      if ('caches' in window) {
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => caches.delete(k)));
      }
      if ('serviceWorker' in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map((r) => r.unregister()));
      }
      await Promise.all([
        fetch('./index.html', { cache: 'reload' }),
        fetch('./css/main.css', { cache: 'reload' }),
        fetch('./css/animations.css', { cache: 'reload' }),
        fetch('./js/ui-controller.js', { cache: 'reload' }),
        fetch('./js/game-engine.js', { cache: 'reload' }),
        fetch('./js/audio-fx.js', { cache: 'reload' })
      ]).catch(() => {});
    } catch {
      // Continuar con recarga aunque falle algún permiso de caché
    }
    const cleanUrl = `${window.location.origin}${window.location.pathname}?v=${Date.now()}`;
    window.location.replace(cleanUrl);
  });

  document.addEventListener('click', (e) => {
    if (
      !dom.audioMixerPopover.classList.contains('hidden') &&
      !dom.audioMixerPopover.contains(e.target) &&
      e.target !== dom.btnAudioMixer
    ) {
      dom.audioMixerPopover.classList.add('hidden');
    }
  });

  dom.btnRoomPill.addEventListener('click', copyRoomCode);
  dom.btnCopyCode.addEventListener('click', copyRoomCode);

  dom.btnCreateRoom.addEventListener('click', async () => {
    AudioFX.playClick();
    dom.btnCreateRoom.disabled = true;
    try {
      const roomId = await GameEngine.createRoom(dom.inputName.value);
      enterRoom(roomId);
      showToast(`Sala ${roomId} creada`, 'success');
    } catch (err) {
      AudioFX.playError();
      showToast(err.message, 'error');
    } finally {
      dom.btnCreateRoom.disabled = false;
    }
  });

  dom.btnJoinRoom.addEventListener('click', async () => {
    AudioFX.playClick();
    dom.btnJoinRoom.disabled = true;
    try {
      const { roomId, asVoter } = await GameEngine.joinRoom(
        dom.inputCode.value,
        dom.inputName.value
      );
      enterRoom(roomId);
      showToast(
        asVoter ? `Conectado como votante a ${roomId}` : `Conectado a la sala ${roomId}`,
        'success'
      );
    } catch (err) {
      AudioFX.playError();
      showToast(err.message, 'error');
    } finally {
      dom.btnJoinRoom.disabled = false;
    }
  });

  const syncSettings = () => {
    if (!state.roomId) return;
    const deckLen = Math.max(1, (state.roomData?.deck || []).length);
    let rounds = 10;
    if (dom.selectTotalRounds.value === 'custom') {
      dom.inputCustomRounds.classList.remove('hidden');
      const raw = Math.floor(Number(dom.inputCustomRounds.value) || 1);
      rounds = Math.max(1, Math.min(deckLen, raw));
      dom.inputCustomRounds.value = String(rounds);
    } else {
      dom.inputCustomRounds.classList.add('hidden');
      rounds = Math.min(deckLen, Number(dom.selectTotalRounds.value) || 10);
    }
    GameEngine.updateSettings(
      state.roomId,
      rounds,
      dom.selectDebateDuration.value,
      dom.chkAllowSpectators.checked
    );
  };

  dom.selectTotalRounds.addEventListener('change', () => {
    if (dom.selectTotalRounds.value === 'custom' && !dom.inputCustomRounds.value) {
      dom.inputCustomRounds.value = String(Math.min(10, (state.roomData?.deck || []).length || 10));
    }
    syncSettings();
  });
  dom.inputCustomRounds.addEventListener('change', syncSettings);
  dom.selectDebateDuration.addEventListener('change', syncSettings);
  dom.chkAllowSpectators.addEventListener('change', syncSettings);

  dom.btnStartGame.addEventListener('click', async () => {
    AudioFX.playMatchStart();
    try {
      await GameEngine.startRound(state.roomId);
    } catch (err) {
      AudioFX.playError();
      showToast(err.message, 'error');
    }
  });

  dom.btnLeaveWaiting.addEventListener('click', async () => {
    AudioFX.playClick();
    const id = state.roomId;
    exitToLobby();
    await GameEngine.leaveRoom(id);
  });

  dom.btnGoVoting.addEventListener('click', () => {
    AudioFX.playClick();
    GameEngine.advancePhase(state.roomId, 'debate', 'voting', null);
  });

  dom.btnPlayAgain.addEventListener('click', async () => {
    AudioFX.playClick();
    try {
      await GameEngine.resetForRematch(state.roomId);
    } catch (err) {
      showToast(err.message, 'error');
    }
  });

  dom.btnBackLobby.addEventListener('click', async () => {
    AudioFX.playClick();
    const id = state.roomId;
    exitToLobby();
    await GameEngine.leaveRoom(id);
  });

  // Gestor de Mazos
  const openDeckModal = () => {
    AudioFX.playClick();
    renderDeckModalList();
    dom.modalDeck.classList.remove('hidden');
  };

  dom.btnOpenDeckWaiting.addEventListener('click', openDeckModal);
  dom.btnOpenDeckGame.addEventListener('click', openDeckModal);
  dom.btnCloseDeckModal.addEventListener('click', () => {
    dom.modalDeck.classList.add('hidden');
  });

  dom.btnAddCard.addEventListener('click', async () => {
    try {
      await DeckManager.addCard(
        state.roomId,
        dom.inputNewCard.value,
        state.roomData?.deck || []
      );
      dom.inputNewCard.value = '';
      showToast('Carta añadida al bar', 'success');
    } catch (err) {
      showToast(err.message, 'error');
    }
  });

  dom.btnExportDeck.addEventListener('click', () => {
    DeckManager.exportDeckJSON(state.roomData?.deck || []);
    showToast('Mazo exportado correctamente', 'success');
  });

  dom.inputImportDeck.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const count = await DeckManager.importDeckJSON(state.roomId, file);
      showToast(`Mazo importado · ${count} cartas`, 'success');
    } catch (err) {
      showToast(err.message, 'error');
    }
  });

  dom.btnCloseEditModal.addEventListener('click', () => {
    dom.modalEditCard.classList.add('hidden');
  });

  dom.btnSaveEditCard.addEventListener('click', async () => {
    if (!state.editingCardId) return;
    try {
      await DeckManager.editCard(
        state.roomId,
        state.editingCardId,
        dom.inputEditCardText.value
      );
      dom.modalEditCard.classList.add('hidden');
      showToast('Carta actualizada', 'success');
    } catch (err) {
      showToast(err.message, 'error');
    }
  });

  // Reglas (Lobby + Partida)
  const openRules = () => {
    AudioFX.playClick();
    dom.modalRules.classList.remove('hidden');
  };
  dom.btnOpenRulesLobby?.addEventListener('click', openRules);
  dom.btnOpenRulesGame?.addEventListener('click', openRules);
  dom.btnCloseRulesModal?.addEventListener('click', () => {
    AudioFX.playClick();
    dom.modalRules.classList.add('hidden');
  });
  dom.modalRules?.addEventListener('click', (e) => {
    if (e.target === dom.modalRules) {
      dom.modalRules.classList.add('hidden');
    }
  });

  // Penalización: elegir a quién acusar
  dom.btnOpenPenalty?.addEventListener('click', () => {
    const room = state.roomData;
    const myUid = GameEngine.getCurrentUid();
    if (!room || !myUid || room.accusation?.active) return;

    AudioFX.playClick();
    const candidates = (room.playerOrder || []).filter((uid) => uid !== myUid);
    const buttons = candidates.map((targetUid) => {
      const targetPlayer = room.players?.[targetUid];
      const role = targetPlayer?.roleId ? CHARACTERS[targetPlayer.roleId] : null;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'vote-candidate-btn';

      const nameEl = document.createElement('strong');
      nameEl.textContent = targetPlayer?.name || 'Jugador';
      const roleEl = document.createElement('span');
      roleEl.className = 'form-label';
      roleEl.textContent = role ? role.title : '';

      btn.append(nameEl, roleEl);
      btn.addEventListener('click', async () => {
        try {
          AudioFX.playError();
          dom.modalAccusePick.classList.add('hidden');
          await GameEngine.startAccusation(state.roomId, targetUid);
        } catch (err) {
          showToast(err.message, 'error');
        }
      });
      return btn;
    });

    dom.accusePickList.replaceChildren(...buttons);
    dom.modalAccusePick.classList.remove('hidden');
  });

  dom.btnCloseAccusePick?.addEventListener('click', () => {
    AudioFX.playClick();
    dom.modalAccusePick.classList.add('hidden');
  });
  dom.modalAccusePick?.addEventListener('click', (e) => {
    if (e.target === dom.modalAccusePick) {
      dom.modalAccusePick.classList.add('hidden');
    }
  });

  // Evitar recarga accidental por deslizamiento (pull-to-refresh) en móvil y confirmación al salir de sala
  let touchStartY = 0;
  document.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches.length === 1) {
        touchStartY = e.touches[0].clientY;
      }
    },
    { passive: true }
  );

  document.addEventListener(
    'touchmove',
    (e) => {
      if (e.touches.length !== 1) return;
      const currentY = e.touches[0].clientY;
      const isPullingDown = currentY > touchStartY;
      const scrollableParent = e.target.closest?.('.modal-body, .deck-list');
      const parentScrolled = scrollableParent && scrollableParent.scrollTop > 0;
      if (window.scrollY <= 0 && isPullingDown && !parentScrolled) {
        e.preventDefault();
      }
    },
    { passive: false }
  );

  window.addEventListener('beforeunload', (e) => {
    if (state.roomId) {
      e.preventDefault();
      e.returnValue = '';
    }
  });

  dom.inputCode.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') dom.btnJoinRoom.click();
  });

  dom.inputName.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      if (dom.inputCode.value.trim().length > 0) {
        dom.btnJoinRoom.click();
      } else {
        dom.btnCreateRoom.click();
      }
    }
  });

  dom.inputNewCard.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') dom.btnAddCard.click();
  });

  setupTiltEffect();
}

function normalizeViewportScale() {
  // Medir el tamaño base real del sistema/navegador (estándar = 16px)
  const probe = document.createElement('span');
  probe.style.cssText = 'position:absolute;visibility:hidden;font-size:medium;line-height:1;';
  probe.textContent = 'M';
  document.body.appendChild(probe);
  const mediumPx = parseFloat(getComputedStyle(probe).fontSize) || 16;
  probe.remove();

  // Compensar si el usuario tiene letra grande o accesibilidad en móvil/navegador
  const fontComp = Math.max(0.55, Math.min(1.1, 16 / mediumPx));

  // Ajustar suavemente si el zoom o la pantalla reducen la altura útil
  const vh = window.visualViewport?.height || window.innerHeight;
  const fitScale = vh < 740 ? Math.max(0.76, vh / 740) : 1;

  // Compensar zoom táctil si existiera
  const vvScale = window.visualViewport?.scale || 1;
  const zoomComp = vvScale > 1.02 ? Math.max(0.65, 1 / vvScale) : 1;

  const finalPx = (16 * fontComp * fitScale * zoomComp).toFixed(2);
  document.documentElement.style.fontSize = `${finalPx}px`;
}

async function autoClearCacheOnOpen() {
  try {
    if ('caches' in window) {
      const keys = await caches.keys();
      await Promise.all(keys.map((k) => caches.delete(k)));
    }
    if ('serviceWorker' in navigator) {
      const reg = await navigator.serviceWorker.register('./sw.js', {
        updateViaCache: 'none'
      });
      reg.update().catch(() => {});
    }
  } catch {
    // Ignorar si el navegador restringe caché/SW en modo privado
  }
}

async function bootstrap() {
  normalizeViewportScale();
  window.addEventListener('resize', normalizeViewportScale, { passive: true });
  window.visualViewport?.addEventListener('resize', normalizeViewportScale, { passive: true });

  autoClearCacheOnOpen();
  bindEvents();
  try {
    await initAuth();
    hideBanner();
  } catch (err) {
    if (err.message === 'FIREBASE_NOT_CONFIGURED') {
      showBanner(
        'Configuración pendiente: agrega tus credenciales de Firebase en js/firebase-config.js para crear o unirte a salas en tiempo real.',
        false
      );
      dom.btnCreateRoom.disabled = true;
      dom.btnJoinRoom.disabled = true;
    } else {
      showBanner(`No se pudo iniciar sesión en Firebase: ${err.message}`, true);
    }
  }
}

bootstrap();
