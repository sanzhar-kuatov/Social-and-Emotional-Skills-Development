import { motion } from 'framer-motion';
import { useEffect } from 'react';
import { speak } from '../audio/speech';
import { Confetti } from './Confetti';
import { Mascot } from './Mascot';
import { HomeIcon, NextIcon, RestartIcon, StarIcon } from './Icons';
import { DONE, MODULE_DONE } from '../data/feedback';
import { sfx } from '../audio/sfx';

interface Props {
  stars: number;
  correct: number;
  mistakes: number;
  isLast: boolean;
  tip?: string;
  onReplay: () => void;
  onNext: () => void;
  onHome: () => void;
}

export function CompletionScreen({ stars, correct, mistakes, isLast, tip, onReplay, onNext, onHome }: Props) {
  useEffect(() => {
    speak(isLast ? MODULE_DONE : DONE);
    if (tip) speak(tip, { queue: true });
  }, [isLast, tip]);
  const btn = (label: string, icon: JSX.Element, onClick: () => void, bg: string, color = '#3B3355') => (
    <button
      type="button"
      onClick={() => {
        sfx.click();
        onClick();
      }}
      className="btn-3d flex h-[92px] items-center gap-3 rounded-full px-9 text-3xl font-black"
      style={{ background: bg, color }}
    >
      {icon}
      {label}
    </button>
  );
  return (
    <motion.div
      className="absolute inset-0 z-50 flex items-center justify-center bg-ink/35 backdrop-blur-[3px]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <Confetti />
      <motion.div
        initial={{ scale: 0.5, y: 80 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 220, damping: 18 }}
        className="relative flex w-[980px] flex-col items-center rounded-5xl bg-cream px-14 pb-12 pt-10 shadow-soft ring-[12px] ring-white"
      >
        <div className="absolute -left-36 -top-28">
          <Mascot size={210} mood="cheer" />
        </div>
        <h2 className="mt-2 pl-10 text-center text-5xl font-black leading-tight text-mint-700">{isLast ? MODULE_DONE : DONE}</h2>
        <div className="my-7 flex gap-6">
          {[1, 2, 3].map((n) => (
            <motion.div
              key={n}
              initial={{ scale: 0, rotate: -90 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.3 + n * 0.25, type: 'spring', stiffness: 300 }}
              onAnimationStart={() => n <= stars && setTimeout(() => sfx.pick(), 300 + n * 250)}
            >
              <StarIcon size={120} filled={n <= stars} />
            </motion.div>
          ))}
        </div>
        <p className="text-3xl font-extrabold text-ink/80">
          Дұрыс жауап: <b className="text-mint-700">{correct}</b>
          {mistakes > 0 && (
            <>
              {'  ·  '}Тағы байқап көрдің: <b className="text-peach-500">{mistakes}</b>
            </>
          )}
        </p>
        {tip && (
          <p className="mt-5 rounded-3xl bg-rose-100 px-8 py-4 text-center text-3xl font-black text-rose-500">💗 {tip}</p>
        )}
        <div className="mt-9 flex gap-6">
          {btn('Қайталау', <RestartIcon size={40} />, onReplay, '#FFFFFF')}
          {isLast
            ? btn('Басты бет', <HomeIcon size={40} />, onHome, '#3FBF7F', '#fff')
            : btn('Келесі', <NextIcon size={40} />, onNext, '#3FBF7F', '#fff')}
          {!isLast && btn('', <HomeIcon size={40} />, onHome, '#FFFFFF')}
        </div>
      </motion.div>
    </motion.div>
  );
}
