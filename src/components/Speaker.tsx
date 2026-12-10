import { useEffect, useState } from 'react';
import { canSpeak, onVoicesChanged, speak } from '../audio/speech';
import { useApp } from '../app/AppState';
import { SpeakerIcon } from './Icons';

/** Shows a speaker button only when Kazakh audio is actually available; otherwise the text is enough. */
export function Speaker({ text, audioKey, size = 60 }: { text: string; audioKey?: string; size?: number }) {
  const { settings } = useApp();
  const [, force] = useState(0);
  useEffect(() => onVoicesChanged(() => force((n) => n + 1)), []);
  if (!settings.speech || !settings.sound || !canSpeak(audioKey)) return null;
  return (
    <button
      type="button"
      aria-label="Тыңдау"
      title="Тыңдау"
      onPointerDown={(e) => e.stopPropagation()}
      onClick={(e) => {
        e.stopPropagation();
        speak(text, audioKey);
      }}
      className="btn-3d flex shrink-0 items-center justify-center rounded-full bg-sun-300 text-ink"
      style={{ width: size, height: size }}
    >
      <SpeakerIcon size={size * 0.55} />
    </button>
  );
}
