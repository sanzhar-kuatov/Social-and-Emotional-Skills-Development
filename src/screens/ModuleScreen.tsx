import { AnimatePresence } from 'framer-motion';
import { useCallback, useEffect, useRef, useState } from 'react';
import type { ModuleDef } from '../types';
import { useApp } from '../app/AppState';
import { navigate } from '../app/useHashRoute';
import { BoardGame } from '../games/BoardGame';
import { QuizGame } from '../games/QuizGame';
import { IconButton } from '../components/IconButton';
import { HomeIcon, NextIcon, RestartIcon } from '../components/Icons';
import { ProgressBar } from '../components/ProgressBar';
import { StarCounter } from '../components/StarCounter';
import { Feedback, type FeedbackMsg } from '../components/Feedback';
import { CompletionScreen } from '../components/CompletionScreen';
import { Speaker } from '../components/Speaker';
import { randomPraise, TRY_AGAIN } from '../data/feedback';
import { starsFor } from '../engine/scoring';
import { sfx } from '../audio/sfx';
import { canSpeak, speak, stopSpeaking } from '../audio/speech';

const totalOf = (m: ModuleDef, i: number) => {
  const a = m.activities[i];
  return a.kind === 'board' ? a.pieces.length : a.count ?? a.questions.length;
};

export function ModuleScreen({ module: m, activityIndex }: { module: ModuleDef; activityIndex: number }) {
  const { recordAnswer, recordActivity, moduleStats } = useApp();
  const index = Math.min(activityIndex, m.activities.length - 1);
  const activity = m.activities[index];
  const isLast = index === m.activities.length - 1;

  const [runKey, setRunKey] = useState(0);
  const [done, setDone] = useState(0);
  const [feedback, setFeedback] = useState<FeedbackMsg | null>(null);
  const [result, setResult] = useState<{ stars: number; mistakes: number; correct: number; tip?: string } | null>(null);
  const correctRef = useRef(0);
  const fbTimer = useRef<number>();
  const total = totalOf(m, index);

  // reset when the activity changes or restarts
  useEffect(() => {
    setDone(0);
    setResult(null);
    setFeedback(null);
    correctRef.current = 0;
    // Children can't read yet: the task is always read aloud when it opens.
    // Coming from the main screen, it follows the module title the card just said.
    speak(activity.instruction, { queue: index === 0 && runKey === 0 });
    return () => stopSpeaking();
  }, [m.id, index, runKey, activity.instruction]);

  const show = useCallback((text: string, kind: FeedbackMsg['kind']) => {
    window.clearTimeout(fbTimer.current);
    setFeedback({ id: Date.now(), text, kind });
    fbTimer.current = window.setTimeout(() => setFeedback(null), 1400);
  }, []);

  const onAnswer = useCallback(
    (correct: boolean) => {
      recordAnswer(m.id, correct);
      if (correct) {
        correctRef.current += 1;
        sfx.correct();
        const praise = randomPraise();
        show(praise, 'good');
        speak(praise);
      } else {
        sfx.tryAgain();
        show(TRY_AGAIN, 'retry');
        speak(TRY_AGAIN);
      }
    },
    [m.id, recordAnswer, show],
  );

  const onComplete = useCallback(
    (mistakes: number) => {
      const stars = starsFor(mistakes);
      recordActivity(m.id, activity.id, stars);
      sfx.win();
      setFeedback(null);
      setResult({ stars, mistakes, correct: correctRef.current, tip: m.tips ? m.tips[Math.floor(Math.random() * m.tips.length)] : undefined });
    },
    [m.id, m.tips, activity.id, recordActivity],
  );

  const restart = () => setRunKey((k) => k + 1);
  const goNext = () => {
    if (isLast) navigate('/');
    else navigate(`/m/${m.id}/${index + 1}`);
  };
  const stats = moduleStats(m.id);

  const gameProps = { moduleId: m.id, color: m.color, onAnswer, onProgress: (d: number) => setDone(d), onComplete };

  return (
    <div className="relative h-full w-full">
      {/* Top bar */}
      <div className="absolute inset-x-0 top-0 flex h-[110px] items-center gap-5 px-6">
        <IconButton label="Басты бет" onClick={() => navigate('/')}>
          <HomeIcon size={38} />
        </IconButton>
        <div className="flex min-w-0 flex-1 items-center gap-4 rounded-full bg-white/85 py-2 pl-2 pr-7 shadow-soft">
          <span className="flex h-[62px] w-[62px] shrink-0 items-center justify-center rounded-full text-3xl font-black text-white" style={{ background: m.color }}>
            {m.number}
          </span>
          <div className="min-w-0 leading-tight">
            <div className="truncate text-[30px] font-black text-ink">{m.title}</div>
            <div className="truncate text-xl font-bold text-ink/60">
              {index + 1}/{m.activities.length}-тапсырма · {activity.title}
            </div>
          </div>
        </div>
        <ProgressBar value={done} total={total} color={m.color} />
        <StarCounter stars={stats.stars} max={stats.maxStars} />
        <IconButton label="Қайтадан бастау" onClick={restart}>
          <RestartIcon size={38} />
        </IconButton>
        <IconButton label="Келесі тапсырма" onClick={goNext} color="#9BE3B8">
          <NextIcon size={40} />
        </IconButton>
      </div>

      {/* Instruction */}
      <div className="absolute inset-x-0 top-[118px] flex justify-center">
        <button
          type="button"
          onClick={() => speak(activity.instruction)}
          className="flex max-w-[1300px] items-center gap-4 rounded-full bg-white/90 py-2 pl-7 pr-2 text-left shadow-soft"
        >
          <span className="text-3xl">👉</span>
          <span className="text-[28px] font-extrabold leading-tight text-ink">{activity.instruction}</span>
          <Speaker text={activity.instruction} size={56} className="pulse-ring" />
          {!canSpeak(activity.instruction) && <span className="w-4" />}
        </button>
      </div>

      <Feedback msg={feedback} />

      {/* Play area */}
      <div className="absolute inset-x-0 bottom-[10px] top-[200px] px-10">
        {activity.kind === 'board' ? (
          <BoardGame key={`${m.id}-${index}-${runKey}`} activity={activity} {...gameProps} />
        ) : (
          <QuizGame key={`${m.id}-${index}-${runKey}`} activity={activity} {...gameProps} />
        )}
      </div>

      <AnimatePresence>
        {result && (
          <CompletionScreen
            stars={result.stars}
            correct={result.correct}
            mistakes={result.mistakes}
            isLast={isLast}
            tip={result.tip}
            onReplay={restart}
            onNext={goNext}
            onHome={() => navigate('/')}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
