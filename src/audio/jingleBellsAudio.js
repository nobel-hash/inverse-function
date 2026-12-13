/**
 * Self-contained, royalty-free Web Audio API Instrumental Piano Engine.
 * Performs "Stille Nacht, heilige Nacht" (Silent Night, Franz Xaver Gruber 1818, public domain)
 * in C Major (6/8 time) with expressive multi-harmonic acoustic grand piano synthesis,
 * left-hand rolling arpeggios, warm stereo hall reverb, and clear mastering presence.
 * 100% offline-ready for Moodle SCORM 1.2.
 */

const NOTE_FREQS = {
  C2: 65.41,
  F2: 87.31,
  G2: 98.0,
  A2: 110.0,
  B2: 123.47,
  C3: 130.81,
  D3: 146.83,
  E3: 164.81,
  F3: 174.61,
  G3: 196.0,
  A3: 220.0,
  B3: 246.94,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.0,
  A4: 440.0,
  B4: 493.88,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99
};

/**
 * Stille Nacht (Silent Night) in C Major, 6/8 time (1 beat = 1 eighth note, 6 eighth notes per bar).
 * Each entry: { beatOffset, note, duration, velocity, hand }
 * Total length: 24 bars = 144 eighth-note beats (with gentle pause before seamless loop).
 */
function buildSilentNightScore() {
  const events = [];
  const addRH = (bar, beatInBar, note, dur, vel = 0.85) => {
    events.push({
      beat: (bar - 1) * 6 + beatInBar,
      note,
      dur,
      vel,
      hand: 'rh'
    });
  };
  const addLH = (bar, notes6, vel = 0.44) => {
    notes6.forEach((n, idx) => {
      if (!n) return;
      events.push({
        beat: (bar - 1) * 6 + idx,
        note: n,
        dur: idx === 0 ? 5.6 : 2.8,
        vel: idx === 0 ? vel * 1.12 : vel * 0.88,
        hand: 'lh'
      });
    });
  };

  // --- Phrase 1: "Stille Nacht, heilige Nacht" (Bars 1–4, C Major) ---
  // Bar 1: G4 (3) A4 (1) G4 (2)
  addRH(1, 0, 'G4', 3.2, 0.86);
  addRH(1, 3, 'A4', 1.2, 0.8);
  addRH(1, 4, 'G4', 2.2, 0.84);
  addLH(1, ['C3', 'G3', 'C4', 'E4', 'C4', 'G3']);

  // Bar 2: E4 (6)
  addRH(2, 0, 'E4', 5.8, 0.82);
  addLH(2, ['C3', 'G3', 'C4', 'E4', 'C4', 'G3']);

  // Bar 3: G4 (3) A4 (1) G4 (2)
  addRH(3, 0, 'G4', 3.2, 0.86);
  addRH(3, 3, 'A4', 1.2, 0.8);
  addRH(3, 4, 'G4', 2.2, 0.84);
  addLH(3, ['C3', 'G3', 'C4', 'E4', 'C4', 'G3']);

  // Bar 4: E4 (6)
  addRH(4, 0, 'E4', 5.8, 0.8);
  addLH(4, ['C3', 'G3', 'C4', 'E4', 'C4', 'G3']);

  // --- Phrase 2: "Alles schläft, einsam wacht" (Bars 5–8, G7 -> C) ---
  // Bar 5: D5 (4) D5 (2)
  addRH(5, 0, 'D5', 4.1, 0.9);
  addRH(5, 4, 'D5', 2.2, 0.84);
  addLH(5, ['G2', 'D3', 'G3', 'B3', 'G3', 'D3']);

  // Bar 6: B4 (6)
  addRH(6, 0, 'B4', 5.8, 0.86);
  addLH(6, ['G2', 'D3', 'F3', 'B3', 'G3', 'D3']);

  // Bar 7: C5 (4) C5 (2)
  addRH(7, 0, 'C5', 4.1, 0.88);
  addRH(7, 4, 'C5', 2.2, 0.82);
  addLH(7, ['C3', 'G3', 'C4', 'E4', 'C4', 'G3']);

  // Bar 8: G4 (6)
  addRH(8, 0, 'G4', 5.8, 0.82);
  addLH(8, ['C3', 'G3', 'C4', 'E4', 'C4', 'G3']);

  // --- Phrase 3: "Nur das traute hochheilige Paar" (Bars 9–12, F -> C) ---
  // Bar 9: A4 (4) A4 (2)
  addRH(9, 0, 'A4', 4.1, 0.88);
  addRH(9, 4, 'A4', 2.2, 0.84);
  addLH(9, ['F2', 'C3', 'F3', 'A3', 'F3', 'C3']);

  // Bar 10: C5 (3) B4 (1) A4 (2)
  addRH(10, 0, 'C5', 3.2, 0.9);
  addRH(10, 3, 'B4', 1.2, 0.84);
  addRH(10, 4, 'A4', 2.2, 0.85);
  addLH(10, ['F2', 'C3', 'F3', 'A3', 'F3', 'C3']);

  // Bar 11: G4 (3) A4 (1) G4 (2)
  addRH(11, 0, 'G4', 3.2, 0.86);
  addRH(11, 3, 'A4', 1.2, 0.8);
  addRH(11, 4, 'G4', 2.2, 0.84);
  addLH(11, ['C3', 'G3', 'C4', 'E4', 'C4', 'G3']);

  // Bar 12: E4 (6)
  addRH(12, 0, 'E4', 5.8, 0.82);
  addLH(12, ['C3', 'G3', 'C4', 'E4', 'C4', 'G3']);

  // --- Phrase 4: "Holder Knabe im lockigen Haar" (Bars 13–16, F -> C) ---
  // Bar 13: A4 (4) A4 (2)
  addRH(13, 0, 'A4', 4.1, 0.88);
  addRH(13, 4, 'A4', 2.2, 0.84);
  addLH(13, ['F2', 'C3', 'F3', 'A3', 'F3', 'C3']);

  // Bar 14: C5 (3) B4 (1) A4 (2)
  addRH(14, 0, 'C5', 3.2, 0.9);
  addRH(14, 3, 'B4', 1.2, 0.84);
  addRH(14, 4, 'A4', 2.2, 0.85);
  addLH(14, ['F2', 'C3', 'F3', 'A3', 'F3', 'C3']);

  // Bar 15: G4 (3) A4 (1) G4 (2)
  addRH(15, 0, 'G4', 3.2, 0.86);
  addRH(15, 3, 'A4', 1.2, 0.8);
  addRH(15, 4, 'G4', 2.2, 0.84);
  addLH(15, ['C3', 'G3', 'C4', 'E4', 'C4', 'G3']);

  // Bar 16: E4 (6)
  addRH(16, 0, 'E4', 5.8, 0.82);
  addLH(16, ['C3', 'G3', 'C4', 'E4', 'C4', 'G3']);

  // --- Phrase 5: "Schlaf in himmlischer Ruh" (Bars 17–20, G7 -> C) ---
  // Bar 17: D5 (4) D5 (2)
  addRH(17, 0, 'D5', 4.1, 0.92);
  addRH(17, 4, 'D5', 2.2, 0.86);
  addLH(17, ['G2', 'D3', 'G3', 'B3', 'G3', 'D3']);

  // Bar 18: F5 (3) D5 (1) B4 (2)
  addRH(18, 0, 'F5', 3.2, 0.94);
  addRH(18, 3, 'D5', 1.2, 0.86);
  addRH(18, 4, 'B4', 2.2, 0.86);
  addLH(18, ['G2', 'D3', 'F3', 'B3', 'F3', 'D3']);

  // Bar 19: C5 (6)
  addRH(19, 0, 'C5', 5.8, 0.9);
  addLH(19, ['C3', 'G3', 'C4', 'E4', 'C4', 'G3']);

  // Bar 20: E5 (6) — gentle warm high glow
  addRH(20, 0, 'E5', 5.8, 0.86);
  addLH(20, ['C3', 'G3', 'C4', 'E4', 'G4', 'C4']);

  // --- Phrase 6: "Schlaf in himmlischer Ruh" (Bars 21–24, C/G -> G7 -> C) ---
  // Bar 21: C5 (2) G4 (2) E4 (2)
  addRH(21, 0, 'C5', 2.2, 0.84);
  addRH(21, 2, 'G4', 2.2, 0.8);
  addRH(21, 4, 'E4', 2.2, 0.78);
  addLH(21, ['G2', 'C3', 'E3', 'G3', 'E3', 'C3']);

  // Bar 22: G4 (3) F4 (1) D4 (2)
  addRH(22, 0, 'G4', 3.2, 0.82);
  addRH(22, 3, 'F4', 1.2, 0.78);
  addRH(22, 4, 'D4', 2.2, 0.78);
  addLH(22, ['G2', 'D3', 'F3', 'B3', 'G3', 'D3']);

  // Bar 23–24: Final warm rolled C Major resolution
  addRH(23, 0, 'C4', 8.5, 0.82);
  addRH(23, 0.15, 'E4', 8.3, 0.62);
  addRH(23, 0.3, 'G4', 8.1, 0.64);
  addRH(23, 0.45, 'C5', 7.9, 0.68);
  addLH(23, ['C2', 'G2', 'C3', 'E3', 'G3', null], 0.48);

  events.sort((a, b) => a.beat - b.beat);
  return events;
}

const SILENT_NIGHT_EVENTS = buildSilentNightScore();
const TOTAL_BEATS = 24 * 6 + 3; // 24 bars + gentle breathing pause before loop
const EIGHTH_NOTE_SECONDS = 0.39; // Peaceful ~51 dotted-quarter BPM (classic Silent Night tempo)
const MASTER_VOLUME = 0.72;

function createHallReverbImpulse(ctx, seconds = 1.9, decay = 2.6) {
  const rate = ctx.sampleRate;
  const length = Math.floor(rate * seconds);
  const impulse = ctx.createBuffer(2, length, rate);
  for (let ch = 0; ch < 2; ch += 1) {
    const channelData = impulse.getChannelData(ch);
    for (let i = 0; i < length; i += 1) {
      const env = Math.pow(1 - i / length, decay);
      channelData[i] = (Math.random() * 2 - 1) * env * 0.45;
    }
  }
  return impulse;
}

class SilentNightPianoPlayer {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.dryBus = null;
    this.wetBus = null;
    this.isPlaying = false;
    this.userMuted = false;
    this.eventIndex = 0;
    this.loopStartTime = 0;
    this.schedulerTimer = null;
    this.listeners = new Set();
    this.unlockBound = false;
    this.handleUserGesture = this.handleUserGesture.bind(this);
  }

  subscribe(listener) {
    this.listeners.add(listener);
    listener(this.getState());
    return () => {
      this.listeners.delete(listener);
    };
  }

  emit() {
    const state = this.getState();
    this.listeners.forEach((fn) => fn(state));
  }

  getState() {
    return {
      isPlaying: this.isPlaying && !this.userMuted,
      userMuted: this.userMuted
    };
  }

  // Kept as a no-op so App.jsx language synchronization remains cleanly decoupled
  setLanguage() {}

  ensureContext() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = MASTER_VOLUME;

      const compressor = this.ctx.createDynamicsCompressor();
      compressor.threshold.setValueAtTime(-14, this.ctx.currentTime);
      compressor.knee.setValueAtTime(18, this.ctx.currentTime);
      compressor.ratio.setValueAtTime(3.0, this.ctx.currentTime);
      compressor.attack.setValueAtTime(0.006, this.ctx.currentTime);
      compressor.release.setValueAtTime(0.22, this.ctx.currentTime);

      this.dryBus = this.ctx.createGain();
      this.dryBus.gain.value = 0.82;

      this.wetBus = this.ctx.createGain();
      this.wetBus.gain.value = 0.34;

      const convolver = this.ctx.createConvolver();
      convolver.buffer = createHallReverbImpulse(this.ctx, 1.9, 2.7);

      this.dryBus.connect(this.masterGain);
      this.wetBus.connect(convolver);
      convolver.connect(this.masterGain);

      this.masterGain.connect(compressor);
      compressor.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  /**
   * Warm acoustic grand piano note synthesis:
   * - Unison slightly-detuned harmonic strings (fundamental + 2nd + 3rd + soft 4th partial)
   * - Dynamic felt-hammer lowpass filter envelope (bright transient settling into warm sustain)
   * - Natural sustain-pedal exponential decay routed through dry + concert-hall reverb bus
   */
  schedulePianoNote(freq, startTime, durationSec, velocity = 0.8) {
    if (!this.ctx || !this.dryBus || !this.wetBus || !freq) return;

    const noteGain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';

    // Felt hammer strike brightness decays naturally into warm woody resonance
    const peakCutoff = Math.min(7200, freq * (4.2 + velocity * 3.0));
    const sustainCutoff = Math.min(2600, freq * 1.9);
    filter.frequency.setValueAtTime(peakCutoff, startTime);
    filter.frequency.exponentialRampToValueAtTime(
      Math.max(240, sustainCutoff),
      startTime + Math.min(0.65, durationSec * 0.55)
    );
    filter.Q.setValueAtTime(0.8, startTime);

    const decayTime = Math.max(0.8, durationSec * 1.35);
    const peakAmp = 0.25 * velocity;
    noteGain.gain.setValueAtTime(0.0001, startTime);
    noteGain.gain.linearRampToValueAtTime(peakAmp, startTime + 0.011);
    noteGain.gain.exponentialRampToValueAtTime(peakAmp * 0.48, startTime + 0.26);
    noteGain.gain.exponentialRampToValueAtTime(0.0001, startTime + decayTime);

    filter.connect(noteGain);
    noteGain.connect(this.dryBus);
    noteGain.connect(this.wetBus);

    // Rich piano harmonic stack (unison pair + octave + twelfth + soft double octave)
    const partials = [
      { mult: 1.0, detune: -1.2, type: 'triangle', gain: 0.65 },
      { mult: 1.0, detune: 1.2, type: 'sine', gain: 0.55 },
      { mult: 2.0, detune: 0.5, type: 'sine', gain: 0.26 },
      { mult: 3.0, detune: -0.6, type: 'sine', gain: 0.11 },
      { mult: 4.0, detune: 0.0, type: 'sine', gain: 0.045 }
    ];

    const stopAt = startTime + decayTime + 0.08;
    partials.forEach((p) => {
      const osc = this.ctx.createOscillator();
      const pGain = this.ctx.createGain();
      osc.type = p.type;
      osc.frequency.setValueAtTime(freq * p.mult, startTime);
      osc.detune.setValueAtTime(p.detune, startTime);
      pGain.gain.setValueAtTime(p.gain, startTime);

      // Upper harmonics decay slightly faster than the fundamental (authentic piano physics)
      if (p.mult >= 2) {
        pGain.gain.exponentialRampToValueAtTime(
          0.001,
          startTime + decayTime / (p.mult * 0.72)
        );
      }

      osc.connect(pGain);
      pGain.connect(filter);
      osc.start(startTime);
      osc.stop(stopAt);
    });
  }

  runScheduler() {
    if (!this.ctx || !this.isPlaying || this.userMuted) return;
    const lookAheadSec = 0.35;
    const horizon = this.ctx.currentTime + lookAheadSec;

    while (true) {
      if (this.eventIndex >= SILENT_NIGHT_EVENTS.length) {
        this.loopStartTime += TOTAL_BEATS * EIGHTH_NOTE_SECONDS;
        this.eventIndex = 0;
      }

      const ev = SILENT_NIGHT_EVENTS[this.eventIndex];
      const noteTime = this.loopStartTime + ev.beat * EIGHTH_NOTE_SECONDS;
      if (noteTime > horizon) break;

      const freq = NOTE_FREQS[ev.note];
      if (freq) {
        this.schedulePianoNote(freq, noteTime, ev.dur * EIGHTH_NOTE_SECONDS, ev.vel);
      }
      this.eventIndex += 1;
    }
  }

  startLoop() {
    if (!this.ctx || this.userMuted) return;
    if (this.isPlaying && this.schedulerTimer) return;

    this.isPlaying = true;
    this.eventIndex = 0;
    this.loopStartTime = this.ctx.currentTime + 0.08;
    this.schedulerTimer = window.setInterval(() => this.runScheduler(), 90);
    this.runScheduler();
    this.emit();
  }

  stopLoop() {
    this.isPlaying = false;
    if (this.schedulerTimer) {
      window.clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }
    this.emit();
  }

  bindGestureUnlock() {
    if (this.unlockBound || typeof window === 'undefined') return;
    this.unlockBound = true;
    window.addEventListener('pointerdown', this.handleUserGesture, { passive: true });
    window.addEventListener('keydown', this.handleUserGesture, { passive: true });
  }

  unbindGestureUnlock() {
    if (!this.unlockBound || typeof window === 'undefined') return;
    this.unlockBound = false;
    window.removeEventListener('pointerdown', this.handleUserGesture);
    window.removeEventListener('keydown', this.handleUserGesture);
  }

  async handleUserGesture() {
    if (this.userMuted) {
      this.unbindGestureUnlock();
      return;
    }
    const ctx = this.ensureContext();
    if (!ctx) return;
    try {
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
      if (ctx.state === 'running') {
        this.unbindGestureUnlock();
        this.startLoop();
      }
    } catch {
      // Retry on next gesture
    }
  }

  async initAutoplay() {
    if (this.userMuted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    this.bindGestureUnlock();

    try {
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
      if (ctx.state === 'running') {
        this.unbindGestureUnlock();
        this.startLoop();
      } else {
        this.emit();
      }
    } catch {
      this.emit();
    }
  }

  async toggleMute() {
    if (this.isPlaying && !this.userMuted && this.ctx?.state === 'running') {
      this.userMuted = true;
      this.stopLoop();
      try {
        await this.ctx.suspend();
      } catch {
        // Ignore suspend failures
      }
      this.emit();
      return false;
    }

    this.userMuted = false;
    const ctx = this.ensureContext();
    if (!ctx) return false;

    try {
      if (ctx.state === 'suspended') {
        await ctx.resume();
      }
      this.unbindGestureUnlock();
      this.startLoop();
      return true;
    } catch {
      this.bindGestureUnlock();
      this.emit();
      return false;
    }
  }
}

export const jingleBellsPlayer = new SilentNightPianoPlayer();
