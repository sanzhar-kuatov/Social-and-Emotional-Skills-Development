import { AnimatePresence, motion } from 'framer-motion';

export interface FeedbackMsg {
  id: number;
  text: string;
  kind: 'good' | 'retry';
}

/** Friendly speech bubble at the top of the play area. */
export function Feedback({ msg }: { msg: FeedbackMsg | null }) {
  return (
    <div className="pointer-events-none absolute left-1/2 top-[118px] z-40 -translate-x-1/2">
      <AnimatePresence mode="wait">
        {msg && (
          <motion.div
            key={msg.id}
            initial={{ y: -30, scale: 0.6, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: -20, opacity: 0, scale: 0.8 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            className="whitespace-nowrap rounded-full px-10 py-4 text-4xl font-black shadow-soft ring-8"
            style={
              msg.kind === 'good'
                ? { background: '#3FBF7F', color: '#fff', boxShadow: '0 0 0 8px rgba(255,255,255,.9)' }
                : { background: '#FFF6D6', color: '#7A5A00', boxShadow: '0 0 0 8px rgba(255,255,255,.9)' }
            }
          >
            {msg.kind === 'good' ? '⭐ ' : '🤔 '}
            {msg.text}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
