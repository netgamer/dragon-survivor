/** Tiny Web Audio synth: roulette ticks, click, and rarity fanfares. No assets. */
const SOUND_KEY = 'dragon-survivor.sound';

export class Sfx {
  constructor() {
    this.enabled = true;
    this.ctx = null;
    this.master = null;
    this.noiseBuf = null;
    this.lastTick = 0;
    this.adPaused = false;
    try {
      if (localStorage.getItem(SOUND_KEY) === 'off') this.enabled = false;
    } catch (_) {
      /* storage may be blocked */
    }
  }

  /** Must be called from a user gesture (click/touch). */
  unlock() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.enabled ? 0.9 : 0;
      this.master.connect(this.ctx.destination);
      this.noiseBuf = this._noiseBuffer();
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
    return true;
  }

  setEnabled(on) {
    this.enabled = !!on;
    if (this.master) {
      this.master.gain.cancelScheduledValues(this.ctx.currentTime);
      this.master.gain.setTargetAtTime(this.enabled ? 0.9 : 0, this.ctx.currentTime, 0.02);
    }
    try {
      localStorage.setItem(SOUND_KEY, this.enabled ? 'on' : 'off');
    } catch (_) {
      /* ignore */
    }
  }

  toggle() {
    this.setEnabled(!this.enabled);
    return this.enabled;
  }

  get ready() {
    return !!this.ctx && this.ctx.state === 'running' && this.enabled;
  }

  /** Silence the whole synth while an ad covers the screen. */
  pauseForAd() {
    this.adPaused = true;
    if (this.ctx && this.ctx.state === 'running') {
      try {
        this.ctx.suspend();
      } catch (_) {
        /* context already closed */
      }
    }
  }

  /** Bring the synth back once the ad has closed. */
  resumeFromAd() {
    this.adPaused = false;
    if (this.ctx && this.ctx.state === 'suspended') {
      try {
        this.ctx.resume();
      } catch (_) {
        /* context already closed */
      }
    }
  }

  _noiseBuffer() {
    const len = Math.floor(this.ctx.sampleRate * 1.2);
    const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    return buf;
  }

  _tone({ freq, to, dur = 0.18, type = 'sine', vol = 0.18, at = 0, attack = 0.006 }) {
    if (!this.ready) return;
    const t = this.ctx.currentTime + at;
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (to) osc.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g).connect(this.master);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  _noise({ dur = 0.5, vol = 0.25, at = 0, from = 6000, to = 200, type = 'lowpass', q = 1 }) {
    if (!this.ready || !this.noiseBuf) return;
    const t = this.ctx.currentTime + at;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const filt = this.ctx.createBiquadFilter();
    filt.type = type;
    filt.Q.value = q;
    filt.frequency.setValueAtTime(from, t);
    filt.frequency.exponentialRampToValueAtTime(Math.max(60, to), t + dur);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(filt).connect(g).connect(this.master);
    src.start(t);
    src.stop(t + dur + 0.02);
  }

  /** Tick when a card crosses the center marker. `speed` 0..1 (fast → bright). */
  tick(speed = 1) {
    if (!this.ready) return;
    const now = this.ctx.currentTime;
    if (now - this.lastTick < 0.022) return; // never machine-gun
    this.lastTick = now;
    const s = Math.max(0, Math.min(1, speed));
    this._tone({ freq: 620 + 520 * s, to: 430 + 260 * s, dur: 0.055, type: 'triangle', vol: 0.055 });
    this._tone({ freq: 1800 + 900 * s, dur: 0.02, type: 'square', vol: 0.012 });
  }

  click() {
    if (!this.ready) return;
    this._tone({ freq: 660, to: 990, dur: 0.07, type: 'triangle', vol: 0.06 });
  }

  /** Egg being tapped/cracked. strength 0..1 */
  crack(strength = 1) {
    if (!this.ready) return;
    const s = Math.max(0.1, Math.min(1, strength));
    this._noise({ dur: 0.07 + 0.1 * s, vol: 0.05 + 0.16 * s, from: 9000, to: 1800, type: 'highpass', q: 2 });
    this._tone({ freq: 150 - 30 * s, to: 55, dur: 0.1 + 0.06 * s, type: 'square', vol: 0.04 + 0.05 * s });
  }

  /** Egg shattering open + dragon reveal shimmer. */
  burst(rank = 1) {
    if (!this.ready) return;
    this._noise({ dur: 0.5, vol: 0.24, from: 7000, to: 250, type: 'lowpass', q: 0.8 });
    this._tone({ freq: 180, to: 46, dur: 0.4, type: 'sine', vol: 0.3 });
    this._tone({ freq: 90, to: 40, dur: 0.55, type: 'triangle', vol: 0.18, at: 0.02 });
    const run = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98];
    run.slice(0, 3 + rank).forEach((f, i) =>
      this._tone({ freq: f, dur: 0.34, type: 'triangle', vol: 0.1, at: 0.1 + i * 0.07 })
    );
    this._noise({ dur: 0.9, vol: 0.07, at: 0.2, from: 12000, to: 5000, type: 'highpass' });
  }

  /** Rarity fanfare. rank: 0 common, 1 rare, 2 epic, 3 legendary. */
  reveal(rank = 0) {
    if (!this.ready) return;
    if (rank <= 0) {
      this._tone({ freq: 523.25, dur: 0.22, type: 'sine', vol: 0.16 });
      this._tone({ freq: 783.99, dur: 0.34, type: 'sine', vol: 0.13, at: 0.09 });
      return;
    }
    if (rank === 1) {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) =>
        this._tone({ freq: f, dur: 0.26, type: 'triangle', vol: 0.14, at: i * 0.065 })
      );
      this._noise({ dur: 0.3, vol: 0.05, at: 0.05, from: 9000, to: 3000, type: 'highpass' });
      return;
    }
    if (rank === 2) {
      this._noise({ dur: 0.55, vol: 0.2, at: 0, from: 7000, to: 300 });
      this._tone({ freq: 90, to: 42, dur: 0.5, type: 'sine', vol: 0.3 });
      [659.25, 830.61, 987.77, 1318.5].forEach((f, i) =>
        this._tone({ freq: f, dur: 0.3, type: 'sawtooth', vol: 0.075, at: 0.05 + i * 0.07 })
      );
      this._tone({ freq: 1567.98, dur: 0.6, type: 'sine', vol: 0.1, at: 0.36 });
      return;
    }
    // legendary
    this._noise({ dur: 0.9, vol: 0.28, at: 0, from: 9000, to: 200 });
    this._tone({ freq: 70, to: 30, dur: 0.9, type: 'sine', vol: 0.4 });
    const run = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98, 2093];
    run.forEach((f, i) => this._tone({ freq: f, dur: 0.42, type: 'triangle', vol: 0.12, at: 0.06 + i * 0.062 }));
    run.forEach((f, i) =>
      this._tone({ freq: f * 2, dur: 0.5, type: 'sine', vol: 0.05, at: 0.2 + i * 0.062 })
    );
    this._tone({ freq: 2093, dur: 1.1, type: 'sine', vol: 0.1, at: 0.55 });
    this._tone({ freq: 2637, dur: 1.1, type: 'sine', vol: 0.07, at: 0.66 });
    this._noise({ dur: 1.2, vol: 0.07, at: 0.5, from: 12000, to: 6000, type: 'highpass' });
  }

  /* ------------------------------------------------------------- battle -- */

  /** Basic attack, one voice per element. */
  shoot(element = 'white') {
    if (!this.ready) return;
    const now = this.ctx.currentTime;
    if (this._lastShot && now - this._lastShot < 0.045) return;
    this._lastShot = now;
    const map = {
      fire: [420, 180, 'sawtooth', 0.05],
      ice: [880, 1320, 'triangle', 0.045],
      thunder: [1200, 2400, 'square', 0.03],
      forest: [520, 760, 'sine', 0.045],
      gold: [220, 110, 'sawtooth', 0.05],
      diamond: [1600, 2600, 'triangle', 0.035],
      white: [760, 1180, 'sine', 0.04],
      spotted: [640, 980, 'triangle', 0.04],
    };
    const [f, to, type, vol] = map[element] || map.white;
    this._tone({ freq: f, to, dur: 0.09, type, vol });
  }

  skill(element = 'white') {
    if (!this.ready) return;
    const base = { fire: 180, ice: 720, thunder: 900, forest: 420, gold: 140, diamond: 1400, white: 620, spotted: 520 }[element] || 460;
    this._noise({ dur: 0.36, vol: 0.07, from: 5000, to: 900, type: 'lowpass', q: 0.9 });
    this._tone({ freq: base, to: base * 2.2, dur: 0.3, type: 'triangle', vol: 0.1 });
    this._tone({ freq: base * 0.5, to: base, dur: 0.35, type: 'sine', vol: 0.08, at: 0.02 });
  }

  zap() {
    if (!this.ready) return;
    this._noise({ dur: 0.18, vol: 0.1, from: 11000, to: 3000, type: 'highpass', q: 3 });
    this._tone({ freq: 2200, to: 600, dur: 0.16, type: 'sawtooth', vol: 0.05 });
  }

  kill() {
    if (!this.ready) return;
    const now = this.ctx.currentTime;
    if (this._lastKill && now - this._lastKill < 0.06) return;
    this._lastKill = now;
    this._tone({ freq: 240, to: 90, dur: 0.08, type: 'square', vol: 0.03 });
  }

  hurt() {
    if (!this.ready) return;
    this._noise({ dur: 0.24, vol: 0.13, from: 1800, to: 200, type: 'lowpass', q: 1.2 });
    this._tone({ freq: 140, to: 60, dur: 0.26, type: 'sawtooth', vol: 0.12 });
  }

  pickup() {
    if (!this.ready) return;
    const now = this.ctx.currentTime;
    if (this._lastPick && now - this._lastPick < 0.07) return;
    this._lastPick = now;
    this._tone({ freq: 1180, to: 1720, dur: 0.06, type: 'sine', vol: 0.03 });
  }

  levelup() {
    if (!this.ready) return;
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) =>
      this._tone({ freq: f, dur: 0.3, type: 'triangle', vol: 0.11, at: i * 0.06 })
    );
    this._noise({ dur: 0.5, vol: 0.05, from: 9000, to: 4000, type: 'highpass' });
  }

  upgrade() {
    if (!this.ready) return;
    [680, 880, 1180].forEach((f, i) => this._tone({ freq: f, dur: 0.16, type: 'triangle', vol: 0.08, at: i * 0.05 }));
  }

  boss() {
    if (!this.ready) return;
    this._tone({ freq: 70, to: 42, dur: 1.1, type: 'sawtooth', vol: 0.18 });
    this._tone({ freq: 105, to: 62, dur: 1.0, type: 'square', vol: 0.07, at: 0.05 });
    this._noise({ dur: 1.2, vol: 0.06, from: 900, to: 120, type: 'lowpass', q: 1 });
  }

  battleStart() {
    if (!this.ready) return;
    [392, 523.25, 659.25].forEach((f, i) => this._tone({ freq: f, dur: 0.32, type: 'triangle', vol: 0.09, at: i * 0.07 }));
  }

  victory() {
    if (!this.ready) return;
    const run = [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98, 2093];
    run.forEach((f, i) => this._tone({ freq: f, dur: 0.4, type: 'triangle', vol: 0.12, at: i * 0.09 }));
    this._noise({ dur: 1.1, vol: 0.06, at: 0.2, from: 12000, to: 6000, type: 'highpass' });
  }

  defeat() {
    if (!this.ready) return;
    [392, 349.23, 293.66, 220].forEach((f, i) =>
      this._tone({ freq: f, dur: 0.42, type: 'triangle', vol: 0.1, at: i * 0.13 })
    );
    this._tone({ freq: 110, to: 55, dur: 0.9, type: 'sine', vol: 0.12, at: 0.3 });
  }
}
