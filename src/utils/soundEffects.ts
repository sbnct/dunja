class SoundEngine {
  private ctx: AudioContext | null = null;
  private muted = false;

  private getContext(): AudioContext | null {
    if (this.muted || typeof window === 'undefined') return null;

    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {
        // Autoplay policy may block before first user interaction
      });
    }

    return this.ctx;
  }

  public unlock() {
    const ctx = this.getContext();
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
  }

  public setMuted(mute: boolean) {
    this.muted = mute;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  private playTone(
    freq: number,
    duration: number,
    options?: {
      type?: OscillatorType;
      gain?: number;
      delay?: number;
      endFreq?: number;
      attack?: number;
    }
  ) {
    const ctx = this.getContext();
    if (!ctx || ctx.state !== 'running') return;

    const {
      type = 'sine',
      gain = 0.14,
      delay = 0,
      endFreq,
      attack = 0.012,
    } = options ?? {};

    const startTime = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(
        Math.max(20, endFreq),
        startTime + duration
      );
    }

    amp.gain.setValueAtTime(0.0001, startTime);
    amp.gain.linearRampToValueAtTime(gain, startTime + attack);
    amp.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(amp);
    amp.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  private playFilteredNoise(
    duration: number,
    startFreq: number,
    endFreq: number,
    gain = 0.08,
    delay = 0
  ) {
    const ctx = this.getContext();
    if (!ctx || ctx.state !== 'running') return;

    const startTime = ctx.currentTime + delay;
    const bufferSize = Math.floor(ctx.sampleRate * duration);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.setValueAtTime(1.4, startTime);
    filter.frequency.setValueAtTime(startFreq, startTime);
    filter.frequency.exponentialRampToValueAtTime(
      Math.max(80, endFreq),
      startTime + duration
    );

    const amp = ctx.createGain();
    amp.gain.setValueAtTime(0.0001, startTime);
    amp.gain.linearRampToValueAtTime(gain, startTime + 0.02);
    amp.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    noise.connect(filter);
    filter.connect(amp);
    amp.connect(ctx.destination);

    noise.start(startTime);
    noise.stop(startTime + duration + 0.02);
  }

  public playButtonClick() {
    this.playTone(520, 0.06, {
      type: 'triangle',
      gain: 0.09,
      endFreq: 720,
      attack: 0.005,
    });
  }

  public playPhotoClick() {
    this.playTone(680, 0.08, {
      type: 'sine',
      gain: 0.08,
      endFreq: 960,
      attack: 0.005,
    });
  }

  public playWhooshTransition() {
    this.playFilteredNoise(0.28, 320, 1800, 0.075);
    this.playTone(130, 0.22, {
      type: 'sine',
      gain: 0.12,
      endFreq: 75,
      attack: 0.01,
    });
  }

  public playConfettiPop() {
    this.playTone(150, 0.12, {
      type: 'sine',
      gain: 0.16,
      endFreq: 55,
      attack: 0.004,
    });
    this.playFilteredNoise(0.18, 900, 3200, 0.09, 0.01);

    const sparkles = [784, 987.77, 1174.66, 1567.98];
    sparkles.forEach((freq, i) => {
      this.playTone(freq, 0.24, {
        type: 'triangle',
        gain: 0.075,
        delay: 0.03 + i * 0.04,
      });
    });
  }

  public playIntroSwell() {
    const notes = [261.63, 329.63, 392.0, 493.88, 587.33];
    notes.forEach((freq, i) => {
      this.playTone(freq, 0.75, {
        type: 'triangle',
        gain: 0.065,
        delay: i * 0.07,
        attack: 0.04,
      });
    });
  }

  public playEnvelopeTap(tapIndex: number) {
    // Ascending uplifting scale across 9 taps
    const scale = [
      392.0, // G4
      440.0, // A4
      493.88, // B4
      523.25, // C5
      587.33, // D5
      659.25, // E5
      783.99, // G5
      880.0, // A5
      987.77, // B5
    ];
    const freq = scale[Math.min(scale.length - 1, Math.max(0, tapIndex - 1))];
    this.playTone(freq, 0.14, {
      type: 'triangle',
      gain: 0.12,
      attack: 0.005,
    });
    this.playTone(freq * 2, 0.09, {
      type: 'sine',
      gain: 0.045,
      delay: 0.01,
      attack: 0.004,
    });
  }

  public playEnvelopeOpen() {
    this.playFilteredNoise(0.32, 600, 2600, 0.08);
    const chord = [523.25, 659.25, 783.99, 987.77, 1174.66];
    chord.forEach((freq, i) => {
      this.playTone(freq, 0.65, {
        type: 'triangle',
        gain: 0.08,
        delay: 0.04 + i * 0.045,
        attack: 0.02,
      });
    });
  }

  public playFinaleFanfare() {
    // Two warm upbeat Wrapped chords
    const chord1 = [261.63, 329.63, 392.0, 493.88];
    const chord2 = [293.66, 369.99, 440.0, 587.33, 783.99];

    chord1.forEach((freq, i) => {
      this.playTone(freq, 0.45, {
        type: 'triangle',
        gain: 0.07,
        delay: i * 0.03,
        attack: 0.02,
      });
    });

    chord2.forEach((freq, i) => {
      this.playTone(freq, 0.85, {
        type: 'triangle',
        gain: 0.075,
        delay: 0.32 + i * 0.04,
        attack: 0.03,
      });
    });
  }
}

export const soundEngine = new SoundEngine();
