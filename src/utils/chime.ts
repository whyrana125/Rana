let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') {
    return null;
  }
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as {webkitAudioContext?: typeof AudioContext})
      .webkitAudioContext;
  if (!AudioCtx) {
    return null;
  }
  if (!audioCtx) {
    audioCtx = new AudioCtx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playCelebrationChime(enabled: boolean): void {
  if (!enabled) {
    return;
  }
  const ctx = getAudioContext();
  if (!ctx) {
    return;
  }

  // Warm romantic Fmaj9 arpeggio
  const notes = [349.23, 440.0, 523.25, 659.25, 783.99, 1046.5];
  const now = ctx.currentTime;

  notes.forEach((frequency, index) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(frequency, now + index * 0.085);

    gain.gain.setValueAtTime(0.0001, now + index * 0.085);
    gain.gain.exponentialRampToValueAtTime(0.065, now + index * 0.085 + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + index * 0.085 + 1.3);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + index * 0.085);
    osc.stop(now + index * 0.085 + 1.35);
  });
}

export function playSoftDodgeTone(enabled: boolean): void {
  if (!enabled) {
    return;
  }
  const ctx = getAudioContext();
  if (!ctx) {
    return;
  }

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'triangle';
  osc.frequency.setValueAtTime(420, now);
  osc.frequency.exponentialRampToValueAtTime(590, now + 0.09);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.025, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.15);
}

export function playSoftSelectTone(enabled: boolean): void {
  if (!enabled) {
    return;
  }
  const ctx = getAudioContext();
  if (!ctx) {
    return;
  }

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(523.25, now);
  osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.12);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.035, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.32);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.35);
}

