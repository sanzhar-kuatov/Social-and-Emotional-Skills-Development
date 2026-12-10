import { audioCtx } from './context';

/** Gentle generated background music: a slow pentatonic music-box loop. Off by default. */
const MELODY = [0, 2, 4, 7, 4, 2, 0, -3, 0, 2, 4, 2, 0, -3, -5, -3];
const BASE = 523.25; // C5
const STEP = 0.42;

let timer: number | null = null;
let nextTime = 0;
let index = 0;
let master: GainNode | null = null;

function note(ac: AudioContext, semis: number, t: number) {
  const f = BASE * Math.pow(2, semis / 12);
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = 'sine';
  osc.frequency.value = f;
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.05, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + STEP * 2.2);
  osc.connect(g).connect(master!);
  osc.start(t);
  osc.stop(t + STEP * 2.4);
  if (index % 4 === 0) {
    const b = ac.createOscillator();
    const bg = ac.createGain();
    b.type = 'triangle';
    b.frequency.value = f / 4;
    bg.gain.setValueAtTime(0.0001, t);
    bg.gain.exponentialRampToValueAtTime(0.035, t + 0.05);
    bg.gain.exponentialRampToValueAtTime(0.0001, t + STEP * 3.8);
    b.connect(bg).connect(master!);
    b.start(t);
    b.stop(t + STEP * 4);
  }
}

export function startMusic() {
  const ac = audioCtx();
  if (!ac || timer !== null) return;
  master = ac.createGain();
  master.gain.value = 0.6;
  master.connect(ac.destination);
  nextTime = ac.currentTime + 0.1;
  timer = window.setInterval(() => {
    while (nextTime < ac.currentTime + 1) {
      note(ac, MELODY[index % MELODY.length], nextTime);
      index++;
      nextTime += STEP;
    }
  }, 250);
}

export function stopMusic() {
  if (timer !== null) window.clearInterval(timer);
  timer = null;
  if (master) {
    const m = master;
    const ac = audioCtx();
    if (ac) m.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + 0.3);
    window.setTimeout(() => m.disconnect(), 400);
  }
  master = null;
}
