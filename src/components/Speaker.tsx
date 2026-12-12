import { useEffect, useState } from 'react';
import { canSpeak, onVoicesChanged, speak } from '../audio/speech';
import { useApp } from '../app/AppState';
import { SpeakerIcon } from './Icons';

/** "Listen again" button. Shown only when the phrase can actually be voiced. */
export function Speaker({ text, size = 60, className = '' }: { text: string; size?: number; className?: string }) {
  const { settings } = useApp();
  const [, force] = useState(0);
  useEffect(() => onVoicesChanged(() => force((n) => n + 1)), []);
  if (!settings.speech || !settings.sound || !canSpeak(text)) return null;
  return (
    <span
      role="button"
      tabIndex={0}
      aria-label="Тыңдау"
      title="Тыңдау"
      onPointerDown={(e) => e.stopPropagation()}
      onClick={(e) => {
        e.stopPropagation();
        speak(text);
      }}
      className={`btn-3d flex shrink-0 cursor-pointer items-center justify-center rounded-full bg-sun-300 text-ink ${className}`}
      style={{ width: size, height: size }}
    >
      <SpeakerIcon size={size * 0.55} />
    </span>
  );
}
