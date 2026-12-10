import { useMemo } from 'react';

const COLORS = ['#FFC21A', '#3FBF7F', '#4AA8F0', '#F46A9A', '#8E6BF0', '#FF8F5A'];

export function Confetti({ count = 90 }: { count?: number }) {
  const pieces = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: Math.random() * 100,
        delay: Math.random() * 1.2,
        dur: 2.6 + Math.random() * 2,
        size: 10 + Math.random() * 14,
        color: COLORS[i % COLORS.length],
        dx: `${(Math.random() - 0.5) * 300}px`,
        rot: `${(Math.random() - 0.5) * 1080}deg`,
        round: Math.random() > 0.6,
      })),
    [count],
  );
  return (
    <div className="pointer-events-none fixed inset-0 z-[60] overflow-hidden">
      {pieces.map((p, i) => (
        <span
          key={i}
          className="absolute top-0"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.round ? p.size : p.size * 0.5,
            background: p.color,
            borderRadius: p.round ? '50%' : 3,
            animation: `confetti-fall ${p.dur}s cubic-bezier(.25,.6,.4,1) ${p.delay}s forwards`,
            ['--dx' as string]: p.dx,
            ['--rot' as string]: p.rot,
          }}
        />
      ))}
    </div>
  );
}
