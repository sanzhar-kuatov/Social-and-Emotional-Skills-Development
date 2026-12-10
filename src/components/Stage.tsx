import { useEffect, useState, type ReactNode } from 'react';

/** Everything is designed on a 1600×900 stage and scaled to fit any 16:9-ish screen (1920×1080 ideal). */
export const STAGE_W = 1600;
export const STAGE_H = 900;

export function Stage({ background, children }: { background: ReactNode; children: ReactNode }) {
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const fit = () => setScale(Math.min(window.innerWidth / STAGE_W, window.innerHeight / STAGE_H));
    fit();
    window.addEventListener('resize', fit);
    // Animations and focus can make the browser scroll "overflow: hidden" containers.
    // The stage must never move, so any such scroll is undone (except in [data-scrollable] areas).
    const lock = (e: Event) => {
      const t = e.target;
      if (t instanceof HTMLElement && !t.closest('[data-scrollable]')) {
        t.scrollTop = 0;
        t.scrollLeft = 0;
      } else if (t === document) {
        window.scrollTo(0, 0);
      }
    };
    document.addEventListener('scroll', lock, true);
    return () => {
      window.removeEventListener('resize', fit);
      document.removeEventListener('scroll', lock, true);
    };
  }, []);
  return (
    <div className="fixed inset-0 overflow-hidden">
      <div className="absolute inset-0">{background}</div>
      <div
        className="absolute left-1/2 top-1/2"
        style={{ width: STAGE_W, height: STAGE_H, transform: `translate(-50%, -50%) scale(${scale})`, transformOrigin: 'center' }}
      >
        {children}
      </div>
    </div>
  );
}
