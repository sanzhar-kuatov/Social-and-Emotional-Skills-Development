import { motion } from 'framer-motion';
import { useState } from 'react';
import { MODULES } from '../data/modules';
import { useApp } from '../app/AppState';
import { navigate } from '../app/useHashRoute';
import { Mascot } from '../components/Mascot';
import { IconButton } from '../components/IconButton';
import { FullscreenIcon, SettingsIcon, SpeakerIcon, SoundOffIcon, SoundOnIcon, StarIcon, TeacherIcon } from '../components/Icons';
import { SettingsDialog } from '../components/SettingsDialog';
import { toggleFullscreen } from '../components/fullscreen';
import { sfx } from '../audio/sfx';
import { speak } from '../audio/speech';
import { GREETING } from '../data/feedback';
import type { ModuleDef } from '../types';

function Ring({ value, color }: { value: number; color: string }) {
  const r = 26;
  const c = 2 * Math.PI * r;
  return (
    <svg width="68" height="68" viewBox="0 0 68 68" className="-rotate-90">
      <circle cx="34" cy="34" r={r} stroke="#ECE7F5" strokeWidth="9" fill="white" />
      <circle cx="34" cy="34" r={r} stroke={color} strokeWidth="9" fill="none" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - value)} />
    </svg>
  );
}

function ModuleCard({ m, i }: { m: ModuleDef; i: number }) {
  const { moduleStats } = useApp();
  const st = moduleStats(m.id);
  const complete = st.done === st.total;
  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 40, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 0.05 * i, type: 'spring', stiffness: 220, damping: 20 }}
      whileHover={{ y: -6, scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      onClick={() => {
        sfx.click();
        speak(m.title); // the task instruction follows when the module opens
        navigate(`/m/${m.id}/0`);
      }}
      className="btn-3d relative flex h-[200px] w-[350px] overflow-hidden rounded-4xl bg-white text-left ring-[6px]"
      style={{ ['--tw-ring-color' as string]: m.color + '55' }}
    >
      <div className="relative flex w-[150px] shrink-0 items-center justify-center p-3" style={{ background: m.color + '22' }}>
        <img src={m.cover} alt="" className="max-h-[150px] max-w-full rounded-2xl object-contain drop-shadow" />
        <span className="absolute left-2 top-2 flex h-11 w-11 items-center justify-center rounded-full text-2xl font-black text-white shadow-pop" style={{ background: m.color }}>
          {m.number}
        </span>
      </div>
      <div className="flex flex-1 flex-col justify-between p-4">
        <span className="text-[25px] font-black leading-[1.12] text-ink">{m.title}</span>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <StarIcon size={30} filled={st.stars > 0} />
            <span className="text-xl font-black text-ink/70">
              {st.stars}/{st.maxStars}
            </span>
          </div>
          <div className="relative">
            <Ring value={st.total ? st.done / st.total : 0} color={m.color} />
            <span className="absolute inset-0 flex items-center justify-center text-base font-black text-ink">
              {complete ? '✓' : `${st.done}/${st.total}`}
            </span>
          </div>
        </div>
      </div>
    </motion.button>
  );
}

export function HomeScreen() {
  const { settings, setSettings, moduleStats } = useApp();
  const [showSettings, setShowSettings] = useState(false);
  const totals = MODULES.reduce(
    (acc, m) => {
      const s = moduleStats(m.id);
      return { stars: acc.stars + s.stars, max: acc.max + s.maxStars };
    },
    { stars: 0, max: 0 },
  );
  return (
    <div className="relative h-full w-full">
      {/* toolbar */}
      <div className="absolute right-6 top-6 z-10 flex gap-4">
        <IconButton label={settings.sound ? 'Дыбысты өшіру' : 'Дыбысты қосу'} onClick={() => setSettings({ sound: !settings.sound })}>
          {settings.sound ? <SoundOnIcon size={38} /> : <SoundOffIcon size={38} />}
        </IconButton>
        <IconButton label="Толық экран" onClick={toggleFullscreen}>
          <FullscreenIcon size={36} />
        </IconButton>
        <IconButton label="Баптаулар" onClick={() => setShowSettings(true)}>
          <SettingsIcon size={38} />
        </IconButton>
        <IconButton label="Педагогке" onClick={() => navigate('/teacher')} color="#FFE17A" text="Педагогке">
          <TeacherIcon size={36} />
        </IconButton>
      </div>

      {/* title */}
      <motion.h1
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-outline absolute left-[40px] top-[22px] w-[1000px] text-[54px] font-black leading-[1.05] text-lilac-700"
      >
        Әлеуметтік-эмоционалдық
        <br />
        дағдыларды дамыту
      </motion.h1>

      {/* mascot */}
      <div
        className="absolute bottom-[30px] left-[30px] flex w-[400px] cursor-pointer flex-col items-center"
        onClick={() => speak(GREETING)}
        role="button"
        aria-label={GREETING}
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.4, type: 'spring' }}
          className="relative mb-2 rounded-4xl bg-white px-7 py-5 text-center text-[28px] font-black leading-tight text-ink shadow-soft"
        >
          Сәлем! Мен — Барысжан.
          <br />
          Бірге ойнап, үйренейік!
          <span className="absolute -right-4 -top-4 flex h-12 w-12 items-center justify-center rounded-full bg-sun-300 text-ink shadow-pop"><SpeakerIcon size={28} /></span>
          <span className="absolute -bottom-4 left-1/2 h-8 w-8 -translate-x-1/2 rotate-45 bg-white" />
        </motion.div>
        <Mascot size={300} />
        <div className="btn-3d mt-2 flex items-center gap-2 rounded-full bg-white px-6 py-2">
          <StarIcon size={38} />
          <span className="text-3xl font-black text-ink">
            {totals.stars}
            <span className="text-xl text-ink/50">/{totals.max}</span>
          </span>
        </div>
      </div>

      {/* module cards */}
      <div className="absolute right-[34px] top-[160px] grid grid-cols-3 gap-[26px]">
        {MODULES.map((m, i) => (
          <ModuleCard key={m.id} m={m} i={i} />
        ))}
      </div>

      {showSettings && <SettingsDialog onClose={() => setShowSettings(false)} />}
    </div>
  );
}
