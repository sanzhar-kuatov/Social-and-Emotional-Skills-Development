import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { MODULES } from '../data/modules';
import { setSfxEnabled } from '../audio/sfx';
import { startMusic, stopMusic } from '../audio/music';
import { stopSpeaking } from '../audio/speech';
import {
  emptyProgress, loadProgress, loadSettings, saveProgress, saveSettings,
  type ProgressData, type Settings,
} from '../progress/storage';

interface AppState {
  progress: ProgressData;
  settings: Settings;
  setSettings: (patch: Partial<Settings>) => void;
  /** count one answer (right or wrong) for statistics */
  recordAnswer: (moduleId: string, correct: boolean) => void;
  recordActivity: (moduleId: string, activityId: string, stars: number) => void;
  resetProgress: () => void;
  moduleStats: (moduleId: string) => { done: number; total: number; stars: number; maxStars: number };
}

const Ctx = createContext<AppState | null>(null);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useState<ProgressData>(loadProgress);
  const [settings, setSettingsState] = useState<Settings>(loadSettings);

  useEffect(() => saveProgress(progress), [progress]);
  useEffect(() => {
    saveSettings(settings);
    setSfxEnabled(settings.sound);
    if (!settings.speech || !settings.sound) stopSpeaking();
  }, [settings]);

  // Music needs a user gesture before it may start.
  useEffect(() => {
    if (!settings.music || !settings.sound) {
      stopMusic();
      return;
    }
    const go = () => startMusic();
    go();
    window.addEventListener('pointerdown', go, { once: true });
    return () => window.removeEventListener('pointerdown', go);
  }, [settings.music, settings.sound]);

  const setSettings = useCallback((patch: Partial<Settings>) => setSettingsState((s) => ({ ...s, ...patch })), []);

  const recordAnswer = useCallback((moduleId: string, correct: boolean) => {
    setProgress((p) => {
      const m = p.modules[moduleId] ?? { activities: {}, correct: 0, wrong: 0 };
      return {
        ...p,
        modules: { ...p.modules, [moduleId]: { ...m, correct: m.correct + (correct ? 1 : 0), wrong: m.wrong + (correct ? 0 : 1) } },
      };
    });
  }, []);

  const recordActivity = useCallback((moduleId: string, activityId: string, stars: number) => {
    setProgress((p) => {
      const m = p.modules[moduleId] ?? { activities: {}, correct: 0, wrong: 0 };
      const a = m.activities[activityId] ?? { completed: 0, bestStars: 0, lastStars: 0 };
      return {
        ...p,
        modules: {
          ...p.modules,
          [moduleId]: {
            ...m,
            activities: {
              ...m.activities,
              [activityId]: { completed: a.completed + 1, bestStars: Math.max(a.bestStars, stars), lastStars: stars },
            },
          },
        },
      };
    });
  }, []);

  const resetProgress = useCallback(() => setProgress(emptyProgress()), []);

  const moduleStats = useCallback(
    (moduleId: string) => {
      const def = MODULES.find((m) => m.id === moduleId);
      const total = def?.activities.length ?? 0;
      const acts = progress.modules[moduleId]?.activities ?? {};
      const ids = def?.activities.map((a) => a.id) ?? [];
      const done = ids.filter((id) => (acts[id]?.completed ?? 0) > 0).length;
      const stars = ids.reduce((s, id) => s + (acts[id]?.bestStars ?? 0), 0);
      return { done, total, stars, maxStars: total * 3 };
    },
    [progress],
  );

  const value = useMemo(
    () => ({ progress, settings, setSettings, recordAnswer, recordActivity, resetProgress, moduleStats }),
    [progress, settings, setSettings, recordAnswer, recordActivity, resetProgress, moduleStats],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useApp() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useApp outside provider');
  return c;
}
