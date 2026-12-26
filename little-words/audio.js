/**
 * Little Words — Audio & iOS-Safe Bilingual Speech Engine (English + Hungarian)
 *
 * Uses:
 *  - Web Audio API synthesizer for warm marimba chimes, gentle wobble boops,
 *    and celebration fanfare (100% offline, instant playback, zero file lag).
 *  - Safe SpeechSynthesis wrapper for English (en-*) and Hungarian (hu-HU)
 *    with iOS Safari unlock, source-aware button wave animation, and stall protection.
 */

class LittleWordsAudio {
  constructor() {
    this.ctx = null;
    this.voices = [];
    this.huVoices = [];
    this.selectedVoiceURI = '';
    this.selectedHuVoiceURI = '';
    this.speed = 'slow'; // 'slow' or 'normal'
    this.sfxEnabled = true;
    this.praiseEnabled = true;
    this.unlocked = false;
    this.onSpeakingChange = null;
    this.activeSource = 'word';
    this._speakTimer = null;

    this.loadVoices();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.onvoiceschanged = () => {
        this.loadVoices();
      };
    }
  }

  getAudioContext() {
    if (typeof navigator !== 'undefined' && navigator.audioSession && navigator.audioSession.type !== 'playback') {
      try { navigator.audioSession.type = 'playback'; } catch (_) {}
    }
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && (this.ctx.state === 'suspended' || this.ctx.state === 'interrupted')) {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  unlock() {
    if (this.unlocked) {
      this.getAudioContext();
      return;
    }
    this.unlocked = true;

    const ctx = this.getAudioContext();
    if (ctx) {
      try {
        const buffer = ctx.createBuffer(1, 1, 22050);
        const source = ctx.createBufferSource();
        source.buffer = buffer;
        source.connect(ctx.destination);
        source.start(0);
      } catch (_) {}
    }

    if ('speechSynthesis' in window) {
      try {
        const silent = new SpeechSynthesisUtterance('');
        silent.volume = 0;
        window.speechSynthesis.speak(silent);
        this.loadVoices();
      } catch (_) {}
    }
  }

  loadVoices() {
    if (!('speechSynthesis' in window)) return [];
    const all = window.speechSynthesis.getVoices() || [];

    // English voices
    const english = all.filter((v) => v.lang && v.lang.toLowerCase().startsWith('en'));
    english.sort((a, b) => {
      const score = (v) => {
        let s = 0;
        const name = (v.name || '').toLowerCase();
        if (v.lang === 'en-US') s += 4;
        if (v.lang === 'en-GB') s += 3;
        if (name.includes('samantha') || name.includes('serena') || name.includes('ava') || name.includes('allison')) s += 5;
        if (name.includes('natural') || name.includes('enhanced') || name.includes('premium')) s += 4;
        if (name.includes('google')) s += 2;
        if (v.localService) s += 1;
        return s;
      };
      return score(b) - score(a);
    });
    this.voices = english.length ? english : all;

    // Hungarian voices (hu-HU, e.g. Tünde on iOS/macOS, Noemi/Szabolcs on Windows/Edge)
    const hungarian = all.filter((v) => v.lang && v.lang.toLowerCase().startsWith('hu'));
    hungarian.sort((a, b) => {
      const score = (v) => {
        let s = 0;
        const name = (v.name || '').toLowerCase();
        if (name.includes('tünde') || name.includes('tunde') || name.includes('noemi') || name.includes('mariska')) s += 5;
        if (name.includes('natural') || name.includes('enhanced') || name.includes('premium')) s += 4;
        if (v.localService) s += 1;
        return s;
      };
      return score(b) - score(a);
    });
    this.huVoices = hungarian;

    return this.voices;
  }

  getBestVoice() {
    if (!this.voices.length) this.loadVoices();
    if (this.selectedVoiceURI) {
      const match = this.voices.find((v) => v.voiceURI === this.selectedVoiceURI);
      if (match) return match;
    }
    return this.voices[0] || null;
  }

  getBestHungarianVoice() {
    if (!this.huVoices.length) this.loadVoices();
    if (this.selectedHuVoiceURI) {
      const match = this.huVoices.find((v) => v.voiceURI === this.selectedHuVoiceURI);
      if (match) return match;
    }
    return this.huVoices[0] || null;
  }

  setSpeaking(flag, source) {
    if (source) this.activeSource = source;
    if (typeof this.onSpeakingChange === 'function') {
      this.onSpeakingChange(flag, this.activeSource);
    }
  }

  cancelSpeech() {
    clearTimeout(this._speakTimer);
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (_) {}
    }
    this.setSpeaking(false, this.activeSource);
  }

  /**
   * Speak English word, helper sentence, or praise clearly for toddlers.
   */
  speak(text, { onEnd, rateOverride, isWord = false, source = 'word' } = {}) {
    if (!text) {
      if (onEnd) onEnd();
      return;
    }
    if (!('speechSynthesis' in window)) {
      if (onEnd) setTimeout(onEnd, 450);
      return;
    }

    this.cancelSpeech();

    this._speakTimer = setTimeout(() => {
      try {
        const utter = new SpeechSynthesisUtterance(text);
        const voice = this.getBestVoice();
        if (voice) {
          utter.voice = voice;
          utter.lang = voice.lang || 'en-US';
        } else {
          utter.lang = 'en-US';
        }

        const baseRate = this.speed === 'slow' ? (source === 'helper' ? 0.84 : 0.78) : 0.96;
        utter.rate = rateOverride != null ? rateOverride : baseRate;
        utter.pitch = isWord ? 1.04 : 1.08;
        utter.volume = 1;

        let finished = false;
        const done = () => {
          if (finished) return;
          finished = true;
          clearTimeout(safety);
          this.setSpeaking(false, source);
          if (onEnd) onEnd();
        };

        utter.onstart = () => this.setSpeaking(true, source);
        utter.onend = done;
        utter.onerror = done;

        const safety = setTimeout(done, Math.max(2200, text.length * 145));

        this.setSpeaking(true, source);
        window.speechSynthesis.speak(utter);
      } catch (_) {
        this.setSpeaking(false, source);
        if (onEnd) onEnd();
      }
    }, 60);
  }

  /**
   * Speak a Hungarian word clearly using hu-HU voice (never attaches an English voice).
   */
  speakHungarian(text, { onEnd, source = 'word' } = {}) {
    if (!text) {
      if (onEnd) onEnd();
      return;
    }
    if (!('speechSynthesis' in window)) {
      if (onEnd) setTimeout(onEnd, 450);
      return;
    }

    this.cancelSpeech();

    this._speakTimer = setTimeout(() => {
      try {
        const utter = new SpeechSynthesisUtterance(text);
        const huVoice = this.getBestHungarianVoice();
        if (huVoice) {
          utter.voice = huVoice;
          utter.lang = huVoice.lang || 'hu-HU';
        } else {
          utter.lang = 'hu-HU';
        }

        utter.rate = this.speed === 'slow' ? 0.84 : 0.98;
        utter.pitch = 1.04;
        utter.volume = 1;

        let finished = false;
        const done = () => {
          if (finished) return;
          finished = true;
          clearTimeout(safety);
          this.setSpeaking(false, source);
          if (onEnd) onEnd();
        };

        utter.onstart = () => this.setSpeaking(true, source);
        utter.onend = done;
        utter.onerror = done;

        const safety = setTimeout(done, Math.max(1900, text.length * 180));

        this.setSpeaking(true, source);
        window.speechSynthesis.speak(utter);
      } catch (_) {
        this.setSpeaking(false, source);
        if (onEnd) onEnd();
      }
    }, 65);
  }

  playTone(freq, startTime, duration, type = 'sine', peakGain = 0.2) {
    const ctx = this.getAudioContext();
    if (!ctx || !this.sfxEnabled) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.exponentialRampToValueAtTime(peakGain, startTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  playTap() {
    const ctx = this.getAudioContext();
    if (!ctx || !this.sfxEnabled) return;
    const now = ctx.currentTime;
    this.playTone(520, now, 0.09, 'sine', 0.11);
  }

  playCorrect() {
    const ctx = this.getAudioContext();
    if (!ctx || !this.sfxEnabled) return;
    const now = ctx.currentTime;
    this.playTone(523.25, now, 0.22, 'triangle', 0.2);
    this.playTone(659.25, now + 0.09, 0.24, 'triangle', 0.22);
    this.playTone(783.99, now + 0.18, 0.34, 'triangle', 0.24);
    this.playTone(1046.5, now + 0.27, 0.42, 'sine', 0.18);
  }

  playGentleTryAgain() {
    const ctx = this.getAudioContext();
    if (!ctx || !this.sfxEnabled) return;
    const now = ctx.currentTime;
    this.playTone(320, now, 0.14, 'sine', 0.14);
    this.playTone(265, now + 0.11, 0.18, 'sine', 0.12);
  }

  playFanfare() {
    const ctx = this.getAudioContext();
    if (!ctx || !this.sfxEnabled) return;
    const now = ctx.currentTime;
    const notes = [
      { f: 523.25, t: 0.0, d: 0.18 },
      { f: 659.25, t: 0.12, d: 0.18 },
      { f: 783.99, t: 0.24, d: 0.18 },
      { f: 1046.5, t: 0.36, d: 0.45 },
      { f: 783.99, t: 0.56, d: 0.18 },
      { f: 1046.5, t: 0.70, d: 0.55 }
    ];
    notes.forEach((n) => this.playTone(n.f, now + n.t, n.d, 'triangle', 0.2));
  }
}

window.lwAudio = new LittleWordsAudio();
