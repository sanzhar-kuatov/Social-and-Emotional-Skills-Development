import { useMemo } from 'react';
import { img } from '../assets';
import type { ThemeKey } from '../types';

const photo = (key: string, extra = '') => (
  <img src={img(key)} alt="" className={`absolute inset-0 h-full w-full object-cover ${extra}`} />
);

function Stars({ n = 70 }: { n?: number }) {
  const stars = useMemo(
    () => Array.from({ length: n }, () => ({ x: Math.random() * 100, y: Math.random() * 80, s: 2 + Math.random() * 4, d: Math.random() * 3 })),
    [n],
  );
  return (
    <>
      {stars.map((s, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-white"
          style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.s, height: s.s, animation: `twinkle ${2 + s.d}s ease-in-out ${s.d}s infinite` }}
        />
      ))}
    </>
  );
}

function Bubbles({ colors }: { colors: string[] }) {
  const items = useMemo(
    () => Array.from({ length: 14 }, (_, i) => ({ x: Math.random() * 100, y: Math.random() * 100, r: 60 + Math.random() * 180, c: colors[i % colors.length], d: Math.random() * 4 })),
    [colors],
  );
  return (
    <>
      {items.map((b, i) => (
        <span
          key={i}
          className="floaty absolute rounded-full"
          style={{ left: `${b.x}%`, top: `${b.y}%`, width: b.r, height: b.r, background: b.c, opacity: 0.35, animationDelay: `${b.d}s`, transform: 'translate(-50%,-50%)' }}
        />
      ))}
    </>
  );
}

function Clouds() {
  return (
    <>
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="absolute"
          style={{ top: `${6 + i * 9}%`, left: 0, animation: `drift ${70 + i * 25}s linear ${-i * 30}s infinite` }}
        >
          <svg width={220 - i * 40} viewBox="0 0 200 80" opacity={0.85}>
            <ellipse cx="60" cy="50" rx="50" ry="26" fill="#fff" />
            <ellipse cx="110" cy="38" rx="48" ry="32" fill="#fff" />
            <ellipse cx="150" cy="54" rx="40" ry="22" fill="#fff" />
          </svg>
        </div>
      ))}
    </>
  );
}

export function Background({ theme }: { theme: ThemeKey | 'home' }) {
  switch (theme) {
    case 'home':
      return <div className="absolute inset-0">{photo('bg/meadow_rainbow')}<Clouds /></div>;
    case 'forest':
    case 'weather':
      return <div className="absolute inset-0">{photo('bg/meadow')}<div className="absolute inset-0 bg-white/25" /><Clouds /></div>;
    case 'meadow':
    case 'professions':
      return <div className="absolute inset-0">{photo('bg/meadow_rainbow')}<div className="absolute inset-0 bg-white/30" /></div>;
    case 'space':
      return <div className="absolute inset-0 bg-[#0d1b4c]">{photo('bg/space')}<Stars /></div>;
    case 'kazakh':
      return (
        <div className="absolute inset-0" style={{ background: 'linear-gradient(160deg,#bfe6ff 0%,#e6f5ff 55%,#fff6d6 100%)' }}>
          {photo('bg/ornament', 'opacity-25 mix-blend-multiply')}
          <Clouds />
        </div>
      );
    case 'clothing':
      return (
        <div className="absolute inset-0" style={{ background: 'linear-gradient(160deg,#c9f1ee 0%,#eefbff 60%,#fff1dc 100%)' }}>
          {photo('bg/ornament', 'opacity-20 mix-blend-multiply')}
        </div>
      );
    case 'tools':
      return <div className="absolute inset-0">{photo('bg/ornament')}<div className="absolute inset-0 bg-white/45" /></div>;
    case 'family':
      return (
        <div className="absolute inset-0" style={{ background: 'linear-gradient(160deg,#ffe0f0 0%,#fff0f7 50%,#f3e6ff 100%)' }}>
          <Bubbles colors={['#ffb3cc', '#cdb8ff', '#ffe17a']} />
        </div>
      );
    case 'emotions':
      return (
        <div className="absolute inset-0" style={{ background: 'linear-gradient(160deg,#fff1d6 0%,#ffe8f0 55%,#e4f3ff 100%)' }}>
          <Bubbles colors={['#ffd36b', '#ffb3cc', '#9ed3ff', '#9be3b8']} />
        </div>
      );
  }
}
