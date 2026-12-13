// Ultra-soft felt-piano & kalimba Web Audio synthesizer for gentle storybook feedback

let audioCtx: AudioContext | null = null;
let softFilter: BiquadFilterNode | null = null;

function getAudioNodes(): { ctx: AudioContext; destination: AudioNode } | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  if (!softFilter) {
    softFilter = audioCtx.createBiquadFilter();
    softFilter.type = 'lowpass';
    softFilter.frequency.setValueAtTime(1050, audioCtx.currentTime);
    softFilter.Q.setValueAtTime(0.6, audioCtx.currentTime);
    softFilter.connect(audioCtx.destination);
  }
  return { ctx: audioCtx, destination: softFilter };
}

function playSoftNote(
  freq: number,
  duration: number,
  peakGain = 0.014,
  delay = 0,
  endFreq?: number,
) {
  const nodes = getAudioNodes();
  if (!nodes) return;
  const { ctx, destination } = nodes;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = 'sine';
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(60, endFreq), now + duration);
  }

  const attack = Math.min(0.036, duration * 0.35);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(peakGain, now + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(destination);

  osc.start(now);
  osc.stop(now + duration + 0.03);
}

export const soundEngine = {
  /** Soft felt water-drop tap for navigation links and UI tabs */
  playTap() {
    playSoftNote(392, 0.09, 0.013, 0, 310);
  },

  /** Warm cushioned kalimba chime for hovering/opening village houses */
  playChime(step = 0) {
    const gentleScale = [329.63, 392.0, 440.0, 493.88, 587.33, 659.25, 783.99];
    const base = gentleScale[Math.abs(step) % gentleScale.length];
    playSoftNote(base, 0.34, 0.015, 0);
    playSoftNote(base * 1.5, 0.28, 0.005, 0.03);
  },

  /** Muffled gentle golf putt thump for moving the ball between hobby greens */
  playPutt() {
    playSoftNote(210, 0.085, 0.018, 0, 125);
    playSoftNote(493.88, 0.14, 0.007, 0.025, 440);
  },

  /** Gentle ascending lullaby chord when all houses or hobbies in a world are discovered */
  playCelebrate() {
    const notes = [329.63, 392.0, 493.88, 659.25];
    notes.forEach((n, idx) => {
      playSoftNote(n, 0.38, 0.013, idx * 0.095);
    });
  },
};
