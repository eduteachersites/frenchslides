import { motion } from 'framer-motion';
import type { VocabularyPair } from '@/data/vocabulary';

interface FlashcardDisplayProps {
  pair: VocabularyPair;
  isVisible: boolean;
}

export default function FlashcardDisplay({ pair, isVisible }: FlashcardDisplayProps) {
  return (
    <motion.div
      className="h-screen w-full flex flex-col"
      initial={{ opacity: 0 }}
      animate={{ opacity: isVisible ? 1 : 0 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
    >
      {/* Category Section - Top */}
      <div className="h-[10%] bg-[#d4f4dd] flex items-center justify-center px-4">
        <p className="text-[clamp(1.2rem,3vw,2rem)] font-semibold text-black text-center">
          {pair.category}
        </p>
      </div>

      {/* French Section - Middle */}
      <div className="h-[45%] bg-[#ffe0e0] flex items-center justify-center px-8 md:px-16 lg:px-24">
        <p className="text-[clamp(1.8rem,5vw,4rem)] font-medium text-black text-center leading-relaxed">
          {pair.french}
        </p>
      </div>

      {/* English Section - Bottom */}
      <div className="h-[45%] bg-[#e0f0ff] flex items-center justify-center px-8 md:px-16 lg:px-24">
        <p className="text-[clamp(1.8rem,5vw,4rem)] font-medium text-black text-center leading-relaxed">
          {pair.english}
        </p>
      </div>
    </motion.div>
  );
}
