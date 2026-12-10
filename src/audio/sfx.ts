import { audioCtx } from './context';

/**
 * All sound effects are synthesised with the Web Audio API: no files, no network, works offline.
 * The "try again" sound is a soft, low bubble on purpose: never a harsh buzzer.
 */
let enabled = true;
export const setSfxEnabled = (v: boolean) => (enabled = v);

function tone(freq: number, start: number, dur: number, type: OscillatorType = 'sine', vol = 0.18, glideTo?: number) {
  const ac = audioCtx();
  if (!ac) return;
  const t0 = ac.currentTime + start;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (glideTo) osc.frequency.exponentialRampToValueAtTime(glideTo, t0 + dur);
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(gain).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

export const sfx = {
  pick() {
    if (enabled) tone(660, 0, 0.09, 'sine', 0.08, 880);
  },
  correct() {
    if (!enabled) return;
    [523.25, 659.25, 783.99].forEach((f, i) => tone(f, i * 0.08, 0.28, 'triangle', 0.16));
    tone(1046.5, 0.24, 0.35, 'sine', 0.08);
  },
  tryAgain() {
    if (enabled) tone(330, 0, 0.22, 'sine', 0.09, 262);
  },
  click() {
    if (enabled) tone(520, 0, 0.06, 'triangle', 0.07);
  },
  win() {
    if (!enabled) return;
    const notes = [523.25, 587.33, 659.25, 783.99, 880, 1046.5];
    notes.forEach((f, i) => tone(f, i * 0.1, 0.3, 'triangle', 0.15));
    [523.25, 659.25, 783.99, 1046.5].forEach((f) => tone(f, 0.7, 0.9, 'sine', 0.07));
  },
};
