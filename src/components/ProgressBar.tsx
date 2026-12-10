import { motion } from 'framer-motion';

export function ProgressBar({ value, total, color = '#3FBF7F' }: { value: number; total: number; color?: string }) {
  const pct = total ? Math.min(100, (value / total) * 100) : 0;
  return (
    <div className="flex items-center gap-3">
      <div className="relative h-7 w-[300px] overflow-hidden rounded-full bg-white/80 shadow-inner ring-4 ring-white">
        <motion.div
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${color}, #ffd34e)` }}
          initial={false}
          animate={{ width: `${pct}%` }}
          transition={{ type: 'spring', stiffness: 120, damping: 18 }}
        />
      </div>
      <span data-testid="progress" className="min-w-[70px] text-2xl font-black text-ink">
        {value}/{total}
      </span>
    </div>
  );
}
