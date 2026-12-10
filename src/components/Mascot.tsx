import { motion } from 'framer-motion';

/** «Барысжан» — a friendly snow-leopard cub mascot (original SVG). */
export function Mascot({ size = 260, mood = 'happy', wave = true }: { size?: number; mood?: 'happy' | 'cheer'; wave?: boolean }) {
  const fur = '#F4F1EA';
  const shade = '#DCD6CA';
  const spot = '#5B5866';
  return (
    <motion.div
      style={{ width: size, height: size * 1.1 }}
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
    >
      <svg viewBox="0 0 240 264" width="100%" height="100%">
        <ellipse cx="120" cy="252" rx="70" ry="10" fill="#000" opacity=".12" />
        {/* tail */}
        <path d="M168 210 C220 210 226 150 196 140 C182 136 176 152 188 158" stroke={fur} strokeWidth="24" fill="none" strokeLinecap="round" />
        <path d="M168 210 C220 210 226 150 196 140 C182 136 176 152 188 158" stroke={spot} strokeWidth="24" fill="none" strokeLinecap="round" strokeDasharray="6 22" opacity=".8" />
        {/* body */}
        <ellipse cx="120" cy="200" rx="58" ry="52" fill={fur} />
        <ellipse cx="120" cy="212" rx="34" ry="34" fill="#fff" />
        <g fill={spot} opacity=".75">
          <circle cx="78" cy="186" r="6" /><circle cx="160" cy="180" r="6" /><circle cx="86" cy="218" r="5" /><circle cx="156" cy="214" r="5" />
        </g>
        {/* feet */}
        <ellipse cx="92" cy="246" rx="22" ry="12" fill={fur} stroke={shade} strokeWidth="3" />
        <ellipse cx="148" cy="246" rx="22" ry="12" fill={fur} stroke={shade} strokeWidth="3" />
        {/* scarf with Kazakh ornament colours */}
        <path d="M72 158 Q120 182 168 158 L166 172 Q120 196 74 172Z" fill="#2FA6E0" />
        <path d="M150 168 l14 34 l-16 -4z" fill="#2FA6E0" />
        <path d="M78 166 Q120 186 162 166" stroke="#FFC21A" strokeWidth="4" fill="none" strokeDasharray="8 6" />
        {/* left arm */}
        <ellipse cx="72" cy="200" rx="14" ry="24" fill={fur} stroke={shade} strokeWidth="3" transform="rotate(14 72 200)" />
        {/* waving right arm */}
        <motion.g
          style={{ originX: '170px', originY: '190px' }}
          animate={wave ? { rotate: [0, -22, 6, -22, 0] } : {}}
          transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 1.4 }}
        >
          <ellipse cx="182" cy="166" rx="14" ry="26" fill={fur} stroke={shade} strokeWidth="3" transform="rotate(-30 182 166)" />
          <circle cx="194" cy="146" r="14" fill={fur} stroke={shade} strokeWidth="3" />
        </motion.g>
        {/* head */}
        <circle cx="70" cy="56" r="22" fill={fur} stroke={shade} strokeWidth="3" />
        <circle cx="70" cy="56" r="11" fill="#FFB7C5" />
        <circle cx="170" cy="56" r="22" fill={fur} stroke={shade} strokeWidth="3" />
        <circle cx="170" cy="56" r="11" fill="#FFB7C5" />
        <ellipse cx="120" cy="104" rx="72" ry="64" fill={fur} />
        <g fill={spot} opacity=".7">
          <circle cx="92" cy="58" r="6" /><circle cx="120" cy="50" r="7" /><circle cx="148" cy="58" r="6" />
          <circle cx="62" cy="100" r="5" /><circle cx="178" cy="100" r="5" /><circle cx="70" cy="124" r="4" /><circle cx="170" cy="124" r="4" />
        </g>
        <ellipse cx="120" cy="128" rx="40" ry="28" fill="#fff" />
        {/* eyes */}
        {mood === 'cheer' ? (
          <g stroke="#2E2A3A" strokeWidth="6" fill="none" strokeLinecap="round">
            <path d="M84 98 Q96 84 108 98" /><path d="M132 98 Q144 84 156 98" />
          </g>
        ) : (
          <g>
            <ellipse cx="96" cy="98" rx="13" ry="15" fill="#2E2A3A" />
            <ellipse cx="144" cy="98" rx="13" ry="15" fill="#2E2A3A" />
            <circle cx="100" cy="92" r="5" fill="#fff" /><circle cx="148" cy="92" r="5" fill="#fff" />
            <circle cx="92" cy="104" r="2.5" fill="#fff" /><circle cx="140" cy="104" r="2.5" fill="#fff" />
          </g>
        )}
        {/* cheeks, nose, mouth */}
        <ellipse cx="78" cy="122" rx="11" ry="7" fill="#FF9FB2" opacity=".6" />
        <ellipse cx="162" cy="122" rx="11" ry="7" fill="#FF9FB2" opacity=".6" />
        <path d="M112 114 h16 l-8 9z" fill="#F07C9A" />
        <path d="M120 123 v6 M120 129 Q110 140 102 132 M120 129 Q130 140 138 132" stroke="#2E2A3A" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        {mood === 'cheer' && <path d="M106 136 Q120 154 134 136Z" fill="#E85A7A" />}
        <g stroke={shade} strokeWidth="2.5" strokeLinecap="round">
          <path d="M60 128 h-22 M62 136 l-20 6" /><path d="M180 128 h22 M178 136 l20 6" />
        </g>
      </svg>
    </motion.div>
  );
}
