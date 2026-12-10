import { RECORDED_AUDIO } from './audioManifest';

/**
 * Speaks Kazakh text. Order of preference:
 *   1. a locally recorded file listed in audioManifest.ts
 *   2. the browser's speech synthesis, only if it has a Kazakh (kk) voice
 * Otherwise nothing is spoken and the text on screen is the fallback.
 */
let kkVoice: SpeechSynthesisVoice | null = null;
const listeners = new Set<() => void>();

function findVoice() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  const voices = window.speechSynthesis.getVoices();
  kkVoice = voices.find((v) => v.lang.toLowerCase().startsWith('kk')) ?? null;
  listeners.forEach((l) => l());
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  findVoice();
  window.speechSynthesis.addEventListener?.('voiceschanged', findVoice);
}

export const hasKazakhVoice = () => kkVoice !== null;
export const onVoicesChanged = (fn: () => void) => {
  listeners.add(fn);
  return () => void listeners.delete(fn);
};

export const textKey = (text: string) =>
  'word-' + text.toLowerCase().replace(/[«»"!?.,:;—–]/g, '').trim().replace(/\s+/g, '-');

let current: HTMLAudioElement | null = null;

export function canSpeak(key?: string) {
  return (key !== undefined && RECORDED_AUDIO.includes(key)) || hasKazakhVoice();
}

export function speak(text: string, key?: string) {
  stopSpeaking();
  const k = key ?? textKey(text);
  if (RECORDED_AUDIO.includes(k)) {
    current = new Audio(`./audio/${k}.mp3`);
    void current.play().catch(() => undefined);
    return;
  }
  if (kkVoice) {
    const u = new SpeechSynthesisUtterance(text);
    u.voice = kkVoice;
    u.lang = kkVoice.lang;
    u.rate = 0.9;
    window.speechSynthesis.speak(u);
  }
}

export function stopSpeaking() {
  if (current) {
    current.pause();
    current = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel();
}
