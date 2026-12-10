import { motion } from 'framer-motion';
import { StarIcon } from './Icons';

export function StarCounter({ stars, max }: { stars: number; max: number }) {
  return (
    <div className="btn-3d flex h-[76px] items-center gap-2 rounded-full bg-white px-5" title="Жұлдыздар">
      <motion.span key={stars} initial={{ scale: 1.6, rotate: -20 }} animate={{ scale: 1, rotate: 0 }}>
        <StarIcon size={44} />
      </motion.span>
      <span className="text-3xl font-black text-ink">
        {stars}
        <span className="text-xl text-ink/50">/{max}</span>
      </span>
    </div>
  );
}
