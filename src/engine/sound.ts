let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!audioCtx) {
    try {
      audioCtx = new AudioCtx();
    } catch {
      return null;
    }
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => undefined);
  }
  return audioCtx;
}

function playTone(
  ctx: AudioContext,
  freqStart: number,
  freqEnd: number,
  durationSec: number,
  volume: number,
  type: OscillatorType = 'sine',
  delaySec = 0
): void {
  const now = ctx.currentTime + delaySec;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freqStart, now);
  osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + durationSec);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + durationSec + 0.02);
}

/** Doux "toc" de club sur la balle quand une étape est réussie */
export function playSwingSound(enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  playTone(ctx, 320, 620, 0.14, 0.06, 'triangle', 0);
  playTone(ctx, 520, 780, 0.16, 0.04, 'sine', 0.06);
}

/** Petit son chaleureux de balle qui tombe dans la coupe */
export function playHoleInSound(enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  playTone(ctx, 260, 140, 0.09, 0.07, 'sine', 0);
  playTone(ctx, 440, 554.37, 0.18, 0.055, 'triangle', 0.09);
  playTone(ctx, 659.25, 880, 0.28, 0.05, 'sine', 0.18);
}

/** Léger souffle sourd pour bunker / rough / obstacle d'eau */
export function playHazardSound(enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  playTone(ctx, 210, 125, 0.22, 0.055, 'sine', 0);
}

/** Accord lumineux de fin de partie 9 ou 18 trous */
export function playVictorySound(enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const notes = [392.0, 493.88, 587.33, 783.99];
  notes.forEach((freq, idx) => {
    playTone(ctx, freq, freq, 0.42, 0.045, 'triangle', idx * 0.11);
  });
}
