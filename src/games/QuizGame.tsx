import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useMemo, useRef, useState } from 'react';
import type { QuizActivity, QuizOption, QuizQuestion } from '../types';
import { sample, shuffle } from '../engine/random';
import { Speaker } from '../components/Speaker';
import { NextIcon } from '../components/Icons';
import { useApp } from '../app/AppState';
import { canSpeak, speak } from '../audio/speech';
import type { GameProps } from './types';

interface Prepared extends QuizQuestion {
  shown: QuizOption[];
}

function prepare(a: QuizActivity): Prepared[] {
  const qs = a.count ? sample(a.questions, a.count) : shuffle(a.questions);
  return qs.map((q) => {
    let opts = q.options;
    if (a.optionsCount) {
      const answer = q.options.find((o) => o.id === q.answer)!;
      opts = [answer, ...sample(q.options.filter((o) => o.id !== q.answer), a.optionsCount - 1)];
    }
    return { ...q, shown: a.fixedOptions ? opts : shuffle(opts) };
  });
}

/** Choose-the-right-answer game: name → picture, picture → name, or a social situation → action. */
export function QuizGame({ activity, color, onAnswer, onProgress, onComplete }: GameProps<QuizActivity>) {
  const { settings } = useApp();
  const questions = useMemo(() => prepare(activity), [activity]);
  const [idx, setIdx] = useState(0);
  const [wrong, setWrong] = useState<string[]>([]);
  const [solved, setSolved] = useState(false);
  const [shakeN, setShakeN] = useState(0);
  const mistakes = useRef(0);
  const q = questions[idx];
  const split = !!q.promptImg;

  useEffect(() => {
    if (settings.autoRead && settings.speech && settings.sound && canSpeak()) speak(q.prompt);
  }, [q, settings.autoRead, settings.speech, settings.sound]);

  const next = () => {
    if (idx + 1 >= questions.length) {
      onComplete(mistakes.current);
      return;
    }
    setIdx(idx + 1);
    setWrong([]);
    setSolved(false);
  };

  const choose = (o: QuizOption) => {
    if (solved || wrong.includes(o.id)) return;
    if (o.id === q.answer) {
      setSolved(true);
      onAnswer(true);
      onProgress(idx + 1, questions.length);
      if (!q.note) window.setTimeout(next, 1200);
      else if (settings.speech && settings.sound && canSpeak()) speak(q.note);
    } else {
      mistakes.current += 1;
      setWrong((w) => [...w, o.id]);
      setShakeN((n) => n + 1);
      onAnswer(false);
    }
  };

  const optionCard = (o: QuizOption, i: number) => {
    const isWrong = wrong.includes(o.id);
    const isRight = solved && o.id === q.answer;
    const style = activity.optionStyle;
    const base = `btn-3d relative flex items-center rounded-4xl bg-white text-ink transition-colors ${
      isRight ? 'ring-[10px] ring-mint-500' : ''
    } ${isWrong ? 'opacity-40 grayscale' : ''}`;
    const anim = {
      initial: { opacity: 0, y: 40 },
      animate: isWrong && wrong[wrong.length - 1] === o.id
        ? { opacity: 1, y: 0, x: [0, -14, 12, -8, 0] }
        : { opacity: 1, y: 0, x: 0, scale: isRight ? 1.05 : 1 },
      transition: { delay: isWrong || isRight ? 0 : i * 0.08 },
    };
    if (style === 'image') {
      return (
        <motion.button key={`${o.id}-${shakeN}-${isWrong}`} type="button" {...anim} onClick={() => choose(o)} data-option-id={o.id} className={`${base} h-[380px] w-[380px] justify-center p-6`} aria-label={o.label ?? o.id}>
          <img src={o.img} alt="" className="max-h-full max-w-full object-contain" />
          {isRight && <Tick />}
        </motion.button>
      );
    }
    if (style === 'imageText') {
      return (
        <motion.button key={`${o.id}-${shakeN}-${isWrong}`} type="button" {...anim} onClick={() => choose(o)} data-option-id={o.id} className={`${base} h-[150px] w-[620px] gap-6 px-5`}>
          <img src={o.img} alt="" className="h-[120px] w-[160px] rounded-2xl object-contain" />
          <span className="text-4xl font-black">{o.label}</span>
          {isRight && <Tick />}
        </motion.button>
      );
    }
    return (
      <motion.button key={`${o.id}-${shakeN}-${isWrong}`} type="button" {...anim} onClick={() => choose(o)} data-option-id={o.id} className={`${base} min-h-[130px] w-[680px] gap-5 px-7 py-4 text-left`}>
        {o.emoji && <span className="text-6xl">{o.emoji}</span>}
        <span className="text-[34px] font-black leading-tight">{o.label}</span>
        {isRight && <Tick />}
      </motion.button>
    );
  };

  return (
    <div className="relative flex h-full flex-col items-center">
      <AnimatePresence mode="wait">
        <motion.div
          key={q.id + idx}
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -80 }}
          className={`flex h-full w-full ${split ? 'items-start justify-center gap-12 pt-2' : 'flex-col items-center justify-start gap-10 pt-8'}`}
        >
          {split ? (
            <>
              <div className="flex w-[700px] flex-col items-center gap-5">
                <div className="flex h-[400px] w-[700px] items-center justify-center rounded-5xl bg-white/90 p-6 shadow-soft ring-8 ring-white">
                  <img src={q.promptImg} alt="" className="max-h-full max-w-full rounded-4xl object-contain" />
                </div>
                <PromptText text={q.prompt} color={color} />
              </div>
              <div className="flex flex-col gap-6">{q.shown.map(optionCard)}</div>
            </>
          ) : (
            <>
              <PromptText text={q.prompt} color={color} big />
              <div className="flex gap-10">{q.shown.map(optionCard)}</div>
            </>
          )}
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        {solved && q.note && (
          <motion.div
            initial={{ y: 120, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 120, opacity: 0 }}
            className="absolute bottom-0 z-30 flex w-[1300px] items-center gap-6 rounded-5xl bg-cream px-8 py-5 shadow-soft ring-8 ring-white"
          >
            <span className="text-6xl">💡</span>
            <p className="flex-1 text-3xl font-extrabold leading-snug text-ink">{q.note}</p>
            <Speaker text={q.note} />
            <button type="button" onClick={next} className="btn-3d flex h-[86px] items-center gap-3 rounded-full bg-mint-500 px-8 text-3xl font-black text-white">
              Келесі <NextIcon size={38} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function PromptText({ text, color, big }: { text: string; color: string; big?: boolean }) {
  return (
    <div className="flex items-center gap-4 rounded-full bg-white/90 px-8 py-3 shadow-soft">
      <span className={`${big ? 'text-5xl' : 'text-4xl'} text-center font-black leading-tight`} style={{ color }}>
        {text}
      </span>
      <Speaker text={text} />
    </div>
  );
}

function Tick() {
  return (
    <motion.span
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      className="absolute -right-4 -top-4 flex h-16 w-16 items-center justify-center rounded-full bg-mint-500 text-4xl font-black text-white shadow-pop"
    >
      ✓
    </motion.span>
  );
}
