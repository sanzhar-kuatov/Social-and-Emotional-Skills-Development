/** Small inline icon set (no icon font / network). */
type P = { size?: number };
const s = (size = 34) => ({ width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2.4, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const });

export const HomeIcon = ({ size }: P) => (<svg {...s(size)}><path d="M3 11l9-8 9 8" /><path d="M5 10v10h5v-6h4v6h5V10" /></svg>);
export const RestartIcon = ({ size }: P) => (<svg {...s(size)}><path d="M3 12a9 9 0 1 0 3-6.7" /><path d="M3 4v5h5" /></svg>);
export const NextIcon = ({ size }: P) => (<svg {...s(size)}><path d="M5 12h14" /><path d="M13 6l6 6-6 6" /></svg>);
export const SoundOnIcon = ({ size }: P) => (<svg {...s(size)}><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" /><path d="M16 9a4 4 0 0 1 0 6" /><path d="M19 6a8 8 0 0 1 0 12" /></svg>);
export const SoundOffIcon = ({ size }: P) => (<svg {...s(size)}><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" /><path d="M17 9l5 6M22 9l-5 6" /></svg>);
export const FullscreenIcon = ({ size }: P) => (<svg {...s(size)}><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></svg>);
export const SettingsIcon = ({ size }: P) => (<svg {...s(size)}><circle cx="12" cy="12" r="3.2" /><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" /></svg>);
export const SpeakerIcon = ({ size }: P) => (<svg {...s(size)}><path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" /><path d="M16.5 8.5a5 5 0 0 1 0 7" /></svg>);
export const TeacherIcon = ({ size }: P) => (<svg {...s(size)}><path d="M2 9l10-5 10 5-10 5z" /><path d="M6 11v5c3 2.5 9 2.5 12 0v-5" /><path d="M22 9v6" /></svg>);
export const CloseIcon = ({ size }: P) => (<svg {...s(size)}><path d="M6 6l12 12M18 6L6 18" /></svg>);
export const StarIcon = ({ size = 34, filled = true }: P & { filled?: boolean }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <path d="M12 2.6l2.9 6 6.5.8-4.8 4.5 1.3 6.5L12 17.2l-5.9 3.2 1.3-6.5L2.6 9.4l6.5-.8z"
      fill={filled ? '#FFC21A' : '#E6E1F0'} stroke={filled ? '#E09A00' : '#CFC8DE'} strokeWidth="1.4" strokeLinejoin="round" />
  </svg>
);
