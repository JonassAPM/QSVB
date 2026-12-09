/**
 * Motor de Audio Procedural (Web Audio API) y Háptica
 * Separa canales de Efectos (FX) y Música con barra de potencia general.
 * Incluye bucle procedural de "En la gruta del rey de la montaña" (Edvard Grieg).
 */

const NOTE_FREQ = {
  B1: 61.74,
  'F#2': 92.5,
  B2: 123.47,
  'F#3': 185.0,
  B3: 246.94,
  C4: 261.63,
  'C#4': 277.18,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  'F#4': 369.99,
  A4: 440.0,
  B4: 493.88
};

// Secuencia exacta según tablatura (64 corcheas = 8 compases 4/4)
const MOUNTAIN_KING_STEPS = [
  // Compás 1: B3 - C#4 - D4 - E4 - F#4 - D4 - F#4
  { m: 'B3', b: 'B1' }, { m: 'C#4' }, { m: 'D4', b: 'F#2' }, { m: 'E4' },
  { m: 'F#4', b: 'B1' }, { m: 'D4' }, { m: 'F#4', b: 'F#2', dur: 1.35 }, null,
  // Compás 2: F4 - C#4 - F4 | E4 - C4 - E4
  { m: 'F4', b: 'B1' }, { m: 'C#4' }, { m: 'F4', b: 'F#2', dur: 1.35 }, null,
  { m: 'E4', b: 'B1' }, { m: 'C4' }, { m: 'E4', b: 'F#2', dur: 1.35 }, null,
  // Compás 3 + 4 de corrido: B3 - C#4 - D4 - E4 - F#4 - D4 - F#4 - B4 - A4 - F#4 - D4 - F#4 - A4
  { m: 'B3', b: 'B1' }, { m: 'C#4' }, { m: 'D4', b: 'F#2' }, { m: 'E4' },
  { m: 'F#4', b: 'B1' }, { m: 'D4' }, { m: 'F#4', b: 'F#2' },
  { m: 'B4', b: 'B1' }, { m: 'A4' }, { m: 'F#4', b: 'F#2' }, { m: 'D4' },
  { m: 'F#4', b: 'B1' }, { m: 'A4', b: 'F#2', dur: 2.0 }, null, null, null,
  // Compás 5: B3 - C#4 - D4 - E4 - F#4 - D4 - F#4
  { m: 'B3', b: 'B1' }, { m: 'C#4' }, { m: 'D4', b: 'F#2' }, { m: 'E4' },
  { m: 'F#4', b: 'B1' }, { m: 'D4' }, { m: 'F#4', b: 'F#2', dur: 1.35 }, null,
  // Compás 6: F4 - C#4 - F4 | E4 - C4 - E4
  { m: 'F4', b: 'B1' }, { m: 'C#4' }, { m: 'F4', b: 'F#2', dur: 1.35 }, null,
  { m: 'E4', b: 'B1' }, { m: 'C4' }, { m: 'E4', b: 'F#2', dur: 1.35 }, null,
  // Compás 7 + 8 de corrido: B3 - C#4 - D4 - E4 - F#4 - D4 - F#4 - B4 - F#4 - D4 - F#4 - B4 - B3
  { m: 'B3', b: 'B1' }, { m: 'C#4' }, { m: 'D4', b: 'F#2' }, { m: 'E4' },
  { m: 'F#4', b: 'B1' }, { m: 'D4' }, { m: 'F#4', b: 'F#2' },
  { m: 'B4', b: 'B1' }, { m: 'F#4' }, { m: 'D4', b: 'F#2' }, { m: 'F#4' },
  { m: 'B4', b: 'B1' }, { m: 'B3', b: 'F#2', dur: 2.0 }, null, null, null
];

function clampVol(val, fallback) {
  const num = Number(val);
  if (Number.isNaN(num)) return fallback;
  return Math.max(0, Math.min(1, num));
}

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.sfxGain = null;
    this.musicGain = null;
    this.compressor = null;

    this.muted = localStorage.getItem('qsvb_muted') === 'true';
    this.masterVolume = clampVol(localStorage.getItem('qsvb_vol_master') ?? '0.85', 0.85);
    this.sfxVolume = clampVol(localStorage.getItem('qsvb_vol_sfx') ?? '0.9', 0.9);
    this.musicVolume = clampVol(localStorage.getItem('qsvb_vol_music') ?? '0.55', 0.55);

    this.musicTimer = null;
    this.musicStep = 0;
    this.nextNoteTime = 0;
    this.musicMode = 'menu'; // 'menu' (suave) | 'game' (orquesta creciente)
    this.gameLoopCount = 0;
    this._noiseBuffer = null;
  }

  _initGraph() {
    if (this.ctx) return this.ctx;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;

    this.ctx = new AudioCtx();
    this.compressor = this.ctx.createDynamicsCompressor();
    this.compressor.threshold.value = -10;
    this.compressor.ratio.value = 6;
    this.compressor.connect(this.ctx.destination);

    this.masterGain = this.ctx.createGain();
    this.sfxGain = this.ctx.createGain();
    this.musicGain = this.ctx.createGain();

    this.sfxGain.connect(this.masterGain);
    this.musicGain.connect(this.masterGain);
    this.masterGain.connect(this.compressor);

    this._applyGains();
    return this.ctx;
  }

  _applyGains() {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const masterTarget = this.muted ? 0 : this.masterVolume * 1.45;
    this.masterGain.gain.setTargetAtTime(masterTarget, now, 0.02);
    this.sfxGain.gain.setTargetAtTime(this.sfxVolume, now, 0.02);
    this.musicGain.gain.setTargetAtTime(this.musicVolume, now, 0.02);
  }

  _ensureContext() {
    const ctx = this._initGraph();
    if (!ctx) return null;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    if (this.muted || this.masterVolume <= 0) return null;
    return ctx;
  }

  unlockAndStartMusic() {
    const ctx = this._initGraph();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      ctx.resume().then(() => {
        this._startMusicScheduler();
      }).catch(() => {});
    } else {
      this._startMusicScheduler();
    }
  }

  _startMusicScheduler() {
    if (this.musicTimer) return;
    if (!this.ctx) return;
    this.nextNoteTime = this.ctx.currentTime + 0.05;
    this.musicTimer = setInterval(() => this._scheduleMusic(), 80);
  }

  setMusicMode(mode) {
    const nextMode = mode === 'game' ? 'game' : 'menu';
    if (this.musicMode === nextMode) return;
    this.musicMode = nextMode;
    this.gameLoopCount = 0;
    // Reiniciar desde el inicio de la melodía únicamente al entrar a la partida
    if (nextMode === 'game') {
      this.musicStep = 0;
      if (this.ctx) {
        this.nextNoteTime = this.ctx.currentTime + 0.05;
      }
    }
  }

  _getNoiseBuffer() {
    if (this._noiseBuffer || !this.ctx) return this._noiseBuffer;
    const sampleRate = this.ctx.sampleRate;
    const length = Math.floor(sampleRate * 0.25);
    const buffer = this.ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    this._noiseBuffer = buffer;
    return buffer;
  }

  _scheduleMusic() {
    if (!this.ctx || this.ctx.state !== 'running') return;
    if (this.muted || this.masterVolume <= 0 || this.musicVolume <= 0) {
      this.nextNoteTime = this.ctx.currentTime + 0.08;
      return;
    }

    // Menú constante a 124 BPM; en partida sube el frenetismo vuelta a vuelta sin bajar
    const gameBpms = [132, 146, 160, 174, 186];
    const bpm =
      this.musicMode === 'game'
        ? gameBpms[Math.min(this.gameLoopCount, gameBpms.length - 1)]
        : 124;
    const eighthSec = 60 / bpm / 2;

    while (this.nextNoteTime < this.ctx.currentTime + 0.2) {
      const stepData = MOUNTAIN_KING_STEPS[this.musicStep];
      const t = this.nextNoteTime;

      if (stepData) {
        // 1. Melodía principal (pizzicato / madera)
        if (stepData.m && NOTE_FREQ[stepData.m]) {
          this._playMusicVoice(
            NOTE_FREQ[stepData.m],
            t,
            eighthSec * (stepData.dur || 0.85),
            0.22,
            'triangle'
          );
        }
        // 2. Bajo profundo
        if (stepData.b && NOTE_FREQ[stepData.b]) {
          this._playMusicVoice(
            NOTE_FREQ[stepData.b],
            t,
            eighthSec * 1.15,
            0.28,
            'sine'
          );
        }
      }

      // En partida se suman capas de instrumentos y velocidad creciente
      if (this.musicMode === 'game') {
        const loop = this.gameLoopCount;
        const stepInBar = this.musicStep % 8;

        // 3. Piano armónico (en tiempos fuertes 1 y 3)
        if (stepData?.b && NOTE_FREQ[stepData.b]) {
          this._playPianoNote(NOTE_FREQ[stepData.b] * 2, t, eighthSec * 1.7, 0.14);
          this._playPianoNote(NOTE_FREQ[stepData.b] * 3, t, eighthSec * 1.5, 0.08);
        }
        if (stepData?.m && NOTE_FREQ[stepData.m]) {
          this._playPianoNote(NOTE_FREQ[stepData.m], t, eighthSec * 0.9, 0.12);
        }

        // 4. Tambores: Bombo en tiempos 1 y 3, Caja en tiempos 2 y 4
        if (stepInBar === 0 || stepInBar === 4) {
          this._playKick(t, loop >= 2 ? 0.28 : 0.22);
        }
        if (stepInBar === 2 || stepInBar === 6) {
          this._playSnare(t, loop >= 2 ? 0.14 : 0.1);
        }

        // Vuelta 1+: Se suman cuerdas agudas (violines filtrados) y hi-hat
        if (loop >= 1) {
          if (stepData?.m && NOTE_FREQ[stepData.m]) {
            this._playStringSection(
              NOTE_FREQ[stepData.m] * 2,
              t,
              eighthSec * (stepData.dur || 0.9),
              0.085
            );
          }
          this._playHiHat(t, stepInBar % 2 === 0 ? 0.045 : 0.025);
        }

        // Vuelta 2+: Se suman metales / refuerzo grave y redoble al final de frase
        if (loop >= 2) {
          if (stepData?.m && NOTE_FREQ[stepData.m] && stepInBar % 2 === 0) {
            this._playStringSection(
              NOTE_FREQ[stepData.m] * 0.5,
              t,
              eighthSec * 0.95,
              0.09
            );
          }
          if (this.musicStep >= 60 && this.musicStep % 1 === 0) {
            this._playSnare(t, 0.12);
          }
        }
      }

      this.nextNoteTime += eighthSec;
      this.musicStep += 1;
      if (this.musicStep >= MOUNTAIN_KING_STEPS.length) {
        this.musicStep = 0;
        if (this.musicMode === 'game') {
          this.gameLoopCount += 1;
        }
      }
    }
  }

  _playPianoNote(freq, time, duration, peakGain) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(freq, time);

    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(peakGain, time + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.001, time + Math.max(0.09, duration));

    osc.connect(gain);
    gain.connect(this.musicGain);
    osc.start(time);
    osc.stop(time + Math.max(0.11, duration + 0.02));
  }

  _playStringSection(freq, time, duration, peakGain) {
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, time);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1600, time);

    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(peakGain, time + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, time + Math.max(0.08, duration));

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.musicGain);
    osc.start(time);
    osc.stop(time + Math.max(0.1, duration + 0.02));
  }

  _playKick(time, peakGain) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(135, time);
    osc.frequency.exponentialRampToValueAtTime(42, time + 0.09);

    gain.gain.setValueAtTime(peakGain, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.12);

    osc.connect(gain);
    gain.connect(this.musicGain);
    osc.start(time);
    osc.stop(time + 0.13);
  }

  _playSnare(time, peakGain) {
    const buffer = this._getNoiseBuffer();
    if (!buffer) return;

    const src = this.ctx.createBufferSource();
    src.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1900, time);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(peakGain, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.085);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.musicGain);
    src.start(time);
    src.stop(time + 0.095);
  }

  _playHiHat(time, peakGain) {
    const buffer = this._getNoiseBuffer();
    if (!buffer) return;

    const src = this.ctx.createBufferSource();
    src.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'highpass';
    filter.frequency.setValueAtTime(6500, time);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(peakGain, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.035);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.musicGain);
    src.start(time);
    src.stop(time + 0.04);
  }

  _playMusicVoice(freq, time, duration, peakGain, type) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, time);

    gain.gain.setValueAtTime(0.001, time);
    gain.gain.linearRampToValueAtTime(peakGain, time + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.001, time + Math.max(0.06, duration));

    osc.connect(gain);
    gain.connect(this.musicGain);
    osc.start(time);
    osc.stop(time + Math.max(0.08, duration + 0.02));
  }

  toggleMute() {
    this.muted = !this.muted;
    localStorage.setItem('qsvb_muted', String(this.muted));
    this._initGraph();
    this._applyGains();
    if (!this.muted) this.unlockAndStartMusic();
    return this.muted;
  }

  isMuted() {
    return this.muted;
  }

  setMasterVolume(val) {
    this.masterVolume = clampVol(val, 0.85);
    localStorage.setItem('qsvb_vol_master', String(this.masterVolume));
    if (this.masterVolume > 0 && this.muted) {
      this.muted = false;
      localStorage.setItem('qsvb_muted', 'false');
    }
    this._initGraph();
    this._applyGains();
    if (!this.muted && this.masterVolume > 0) this.unlockAndStartMusic();
  }

  setSfxVolume(val) {
    this.sfxVolume = clampVol(val, 0.9);
    localStorage.setItem('qsvb_vol_sfx', String(this.sfxVolume));
    this._initGraph();
    this._applyGains();
  }

  setMusicVolume(val) {
    this.musicVolume = clampVol(val, 0.55);
    localStorage.setItem('qsvb_vol_music', String(this.musicVolume));
    this._initGraph();
    this._applyGains();
    if (!this.muted && this.musicVolume > 0) this.unlockAndStartMusic();
  }

  getVolumes() {
    return {
      muted: this.muted,
      master: this.masterVolume,
      sfx: this.sfxVolume,
      music: this.musicVolume
    };
  }

  vibrate(pattern) {
    if (this.muted || this.masterVolume <= 0) return;
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      try {
        navigator.vibrate(pattern);
      } catch {
        // Ignorar si el navegador bloquea vibración sin interacción previa
      }
    }
  }

  playClick() {
    this.vibrate(12);
    const ctx = this._ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(620, now);
    osc.frequency.exponentialRampToValueAtTime(220, now + 0.05);

    gain.gain.setValueAtTime(0.28, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.055);

    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.06);
  }

  playDeal() {
    this.vibrate([20, 30, 20]);
    const ctx = this._ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(190, now);
    osc.frequency.exponentialRampToValueAtTime(420, now + 0.18);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.32, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.24);
  }

  playTick(urgent = false) {
    if (urgent) this.vibrate(18);
    const ctx = this._ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(urgent ? 1120 : 880, now);
    gain.gain.setValueAtTime(urgent ? 0.3 : 0.24, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.065);
  }

  playCardFlip() {
    this.vibrate([15, 25, 35]);
    const ctx = this._ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(240, now);
    osc.frequency.exponentialRampToValueAtTime(680, now + 0.14);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.3, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.2);
  }

  playMatchStart() {
    this.vibrate([40, 30, 80]);
    const ctx = this._ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    [196.0, 293.66, 392.0, 587.33].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + i * 0.055);

      gain.gain.setValueAtTime(0.001, now + i * 0.055);
      gain.gain.linearRampToValueAtTime(0.28, now + i * 0.055 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);

      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now + i * 0.055);
      osc.stop(now + 0.6);
    });
  }

  playIncomingVote() {
    this.vibrate(14);
    const ctx = this._ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(740, now);
    osc.frequency.exponentialRampToValueAtTime(980, now + 0.07);

    gain.gain.setValueAtTime(0.18, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.1);
  }

  playVictoryFanfare() {
    this.vibrate([60, 40, 60, 40, 140]);
    const ctx = this._ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const seq = [
      { f: 261.63, t: 0 },
      { f: 329.63, t: 0.08 },
      { f: 392.0, t: 0.16 },
      { f: 523.25, t: 0.24 },
      { f: 659.25, t: 0.34 },
      { f: 783.99, t: 0.44 }
    ];
    seq.forEach(({ f, t }) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, now + t);

      gain.gain.setValueAtTime(0.001, now + t);
      gain.gain.linearRampToValueAtTime(0.28, now + t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + t + 0.55);

      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now + t);
      osc.stop(now + t + 0.6);
    });
  }

  playVote() {
    this.vibrate([35, 25, 45]);
    const ctx = this._ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.setValueAtTime(510, now + 0.06);

    gain.gain.setValueAtTime(0.35, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.2);
  }

  playVotingBell() {
    this.vibrate([30, 40, 60]);
    const ctx = this._ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    [523.25, 659.25].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + i * 0.09);

      gain.gain.setValueAtTime(0.001, now + i * 0.09);
      gain.gain.linearRampToValueAtTime(0.28, now + i * 0.09 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.09 + 0.35);

      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now + i * 0.09);
      osc.stop(now + i * 0.09 + 0.38);
    });
  }

  playWinChord() {
    this.vibrate([50, 50, 100]);
    const ctx = this._ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes = [261.63, 329.63, 392.0, 523.25];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.045);

      gain.gain.setValueAtTime(0.001, now + idx * 0.045);
      gain.gain.linearRampToValueAtTime(0.26, now + idx * 0.045 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.65);

      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now + idx * 0.045);
      osc.stop(now + 0.7);
    });
  }

  playError() {
    this.vibrate([40, 30, 40]);
    const ctx = this._ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.linearRampToValueAtTime(115, now + 0.15);

    gain.gain.setValueAtTime(0.22, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.2);
  }
}

export const AudioFX = new SoundEngine();
