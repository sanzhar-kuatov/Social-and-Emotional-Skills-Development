/** Progress is stored only on this device (localStorage). No accounts, no personal data. */
export interface ActivityProgress {
  completed: number; // how many times finished
  bestStars: number; // 0..3
  lastStars: number;
}

export interface ModuleProgress {
  activities: Record<string, ActivityProgress>;
  correct: number;
  wrong: number;
}

export interface ProgressData {
  version: 1;
  modules: Record<string, ModuleProgress>;
}

const KEY = 'sed-kz-progress-v1';

export const emptyProgress = (): ProgressData => ({ version: 1, modules: {} });

export function loadProgress(): ProgressData {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return emptyProgress();
    const data = JSON.parse(raw) as ProgressData;
    return data?.version === 1 && data.modules ? data : emptyProgress();
  } catch {
    return emptyProgress();
  }
}

export function saveProgress(data: ProgressData) {
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    /* storage full or blocked: the app still works, progress just isn't kept */
  }
}

export interface Settings {
  sound: boolean;
  music: boolean;
  /** read instructions, names and praise aloud (for children who cannot read yet) */
  speech: boolean;
}

const SKEY = 'sed-kz-settings-v1';
export const defaultSettings: Settings = { sound: true, music: false, speech: true };

export function loadSettings(): Settings {
  try {
    return { ...defaultSettings, ...(JSON.parse(localStorage.getItem(SKEY) || '{}') as Partial<Settings>) };
  } catch {
    return defaultSettings;
  }
}

export function saveSettings(s: Settings) {
  try {
    localStorage.setItem(SKEY, JSON.stringify(s));
  } catch {
    /* ignore */
  }
}
