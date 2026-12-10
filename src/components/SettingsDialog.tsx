import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { useApp } from '../app/AppState';
import { hasKazakhVoice, onVoicesChanged } from '../audio/speech';
import { CloseIcon } from './Icons';
import type { Settings } from '../progress/storage';

function Toggle({ label, hint, value, onChange }: { label: string; hint?: string; value: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!value)}
      className="flex w-full items-center justify-between gap-6 rounded-3xl bg-white px-7 py-5 text-left shadow-pop"
    >
      <span>
        <span className="block text-3xl font-black text-ink">{label}</span>
        {hint && <span className="block text-xl font-bold text-ink/55">{hint}</span>}
      </span>
      <span className={`relative h-12 w-24 shrink-0 rounded-full transition-colors ${value ? 'bg-mint-500' : 'bg-ink/20'}`}>
        <span className={`absolute top-1 h-10 w-10 rounded-full bg-white shadow transition-all ${value ? 'left-[52px]' : 'left-1'}`} />
      </span>
    </button>
  );
}

export function SettingsDialog({ onClose }: { onClose: () => void }) {
  const { settings, setSettings } = useApp();
  const [kk, setKk] = useState(hasKazakhVoice());
  useEffect(() => onVoicesChanged(() => setKk(hasKazakhVoice())), []);
  const set = (k: keyof Settings) => (v: boolean) => setSettings({ [k]: v });
  return (
    <motion.div
      className="absolute inset-0 z-50 flex items-center justify-center bg-ink/40"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-[820px] rounded-5xl bg-cream p-10 shadow-soft ring-[10px] ring-white"
      >
        <button type="button" aria-label="Жабу" onClick={onClose} className="btn-3d absolute right-6 top-6 flex h-16 w-16 items-center justify-center rounded-full bg-white">
          <CloseIcon />
        </button>
        <h2 className="mb-7 text-5xl font-black text-ink">Баптаулар</h2>
        <div className="flex flex-col gap-4">
          <Toggle label="Дыбыс әсерлері" hint="Дұрыс жауап, мадақтау дыбыстары" value={settings.sound} onChange={set('sound')} />
          <Toggle label="Фон әуені" hint="Баяу, жайлы әуен" value={settings.music} onChange={set('music')} />
          <Toggle
            label="Нұсқаулықты дауыстап оқу"
            hint={kk ? 'Қазақша дауыс табылды' : 'Бұл құрылғыда қазақша дауыс жоқ — мәтін көрсетіледі'}
            value={settings.speech}
            onChange={set('speech')}
          />
          <Toggle label="Тапсырма ашылғанда автоматты оқу" value={settings.autoRead} onChange={set('autoRead')} />
        </div>
      </motion.div>
    </motion.div>
  );
}
