import type { ReactNode } from 'react';
import { sfx } from '../audio/sfx';

interface Props {
  onClick: () => void;
  label: string;
  children: ReactNode;
  color?: string;
  disabled?: boolean;
  size?: number;
  text?: string;
}

/** Big round 3D button with a Kazakh tooltip label. */
export function IconButton({ onClick, label, children, color = '#ffffff', disabled, size = 76, text }: Props) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={() => {
        sfx.click();
        onClick();
      }}
      className="btn-3d flex items-center justify-center gap-2 rounded-full font-extrabold text-ink disabled:opacity-40"
      style={{ minWidth: size, height: size, background: color, padding: text ? '0 26px' : 0, fontSize: 26 }}
    >
      {children}
      {text && <span>{text}</span>}
    </button>
  );
}
