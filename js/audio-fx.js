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
  // Compás 3: B3 - C#4 - D4 - E4 - F#4 - D4 - F#4
  { m: 'B3', b: 'B1' }, { m: 'C#4' }, { m: 'D4', b: 'F#2' }, { m: 'E4' },
  { m: 'F#4', b: 'B1' }, { m: 'D4' }, { m: 'F#4', b: 'F#2', dur: 1.35 }, null,
  // Compás 4: B4 - A4 - F#4 - D4 - F#4 - A4 (rápidas al final de la frase)
  { m: 'B4', b: 'B1' }, { m: 'A4' }, { m: 'F#4', b: 'F#2' }, { m: 'D4' },
  { m: 'F#4', b: 'B1' }, { m: 'A4', b: 'F#2', dur: 1.35 }, null, null,
  // Compás 5: B3 - C#4 - D4 - E4 - F#4 - D4 - F#4
  { m: 'B3', b: 'B1' }, { m: 'C#4' }, { m: 'D4', b: 'F#2' }, { m: 'E4' },
  { m: 'F#4', b: 'B1' }, { m: 'D4' }, { m: 'F#4', b: 'F#2', dur: 1.35 }, null,
  // Compás 6: F4 - C#4 - F4 | E4 - C4 - E4
  { m: 'F4', b: 'B1' }, { m: 'C#4' }, { m: 'F4', b: 'F#2', dur: 1.35 }, null,
  { m: 'E4', b: 'B1' }, { m: 'C4' }, { m: 'E4', b: 'F#2', dur: 1.35 }, null,
  // Compás 7: B3 - C#4 - D4 - E4 - F#4 - D4 - F#4
  { m: 'B3', b: 'B1' }, { m: 'C#4' }, { m: 'D4', b: 'F#2' }, { m: 'E4' },
  { m: 'F#4', b: 'B1' }, { m: 'D4' }, { m: 'F#4', b: 'F#2', dur: 1.35 }, null,
  // Compás 8: B4 - F#4 - D4 - F#4 - B4 - B3 (rápidas al final de la frase)
  { m: 'B4', b: 'B1' }, { m: 'F#4' }, { m: 'D4', b: 'F#2' }, { m: 'F#4' },
  { m: 'B4', b: 'B1' }, { m: 'B3', b: 'F#2', dur: 1.35 }, null, null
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
    this.musicMode = 'menu'; // 'menu' (2 instrumentos) | 'game' (4 instrumentos)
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
    // Reiniciar desde el inicio de la melodía únicamente al entrar a la partida
    if (nextMode === 'game') {
      this.musicStep = 0;
      if (this.ctx) {
        this.nextNoteTime = this.ctx.currentTime + 0.05;
      }
    }
  }

  _scheduleMusic() {
    if (!this.ctx || this.ctx.state !== 'running') return;
    if (this.muted || this.masterVolume <= 0 || this.musicVolume <= 0) {
      this.nextNoteTime = this.ctx.currentTime + 0.08;
      return;
    }

    // Velocidad constante para no reiniciar ni bajar el ritmo entre vueltas
    const bpm = this.musicMode === 'game' ? 136 : 124;
    const eighthSec = 60 / bpm / 2;

    while (this.nextNoteTime < this.ctx.currentTime + 0.2) {
      const stepData = MOUNTAIN_KING_STEPS[this.musicStep];
      if (stepData) {
        // Instrumento 1: Melodía principal
        if (stepData.m && NOTE_FREQ[stepData.m]) {
          this._playMusicVoice(
            NOTE_FREQ[stepData.m],
            this.nextNoteTime,
            eighthSec * (stepData.dur || 0.85),
            0.22,
            'triangle'
          );
        }
        // Instrumento 2: Bajo pizzicato
        if (stepData.b && NOTE_FREQ[stepData.b]) {
          this._playMusicVoice(
            NOTE_FREQ[stepData.b],
            this.nextNoteTime,
            eighthSec * 1.1,
            0.28,
            'sine'
          );
        }
      }

      // Instrumentos adicionales exclusivos durante la partida
      if (this.musicMode === 'game') {
        // Instrumento 3: Cuerda/armónico agudo en contratiempo o acento
        if (stepData?.m && NOTE_FREQ[stepData.m]) {
          this._playMusicVoice(
            NOTE_FREQ[stepData.m] * 2,
            this.nextNoteTime,
            eighthSec * 0.45,
            0.075,
            'sawtooth'
          );
        }
        // Instrumento 4: Pulso percusivo en cada tiempo fuerte (cada 2 corcheas)
        if (this.musicStep % 2 === 0) {
          this._playPercPulse(
            this.nextNoteTime,
            this.musicStep % 4 === 0 ? 0.14 : 0.07
          );
        }
      }

      this.nextNoteTime += eighthSec;
      this.musicStep += 1;
      if (this.musicStep >= MOUNTAIN_KING_STEPS.length) {
        this.musicStep = 0;
      }
    }
  }

  _playPercPulse(time, peakGain) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(140, time);
    osc.frequency.exponentialRampToValueAtTime(48, time + 0.055);

    gain.gain.setValueAtTime(peakGain, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.065);

    osc.connect(gain);
    gain.connect(this.musicGain);
    osc.start(time);
    osc.stop(time + 0.07);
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

  playTick() {
    const ctx = this._ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, now);
    gain.gain.setValueAtTime(0.24, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.065);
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
