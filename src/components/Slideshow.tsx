import { useState, useEffect } from 'react';
import { vocabularyData } from '@/data/vocabulary';
import FlashcardDisplay from './FlashcardDisplay';

const TRANSITION_INTERVAL = 20000; // 20 seconds

export default function Slideshow() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => {
      // Fade out
      setIsVisible(false);

      // After fade out, change the index and fade in
      setTimeout(() => {
        setCurrentIndex((prevIndex) => {
          const nextIndex = prevIndex + 1;
          return nextIndex >= vocabularyData.length ? 0 : nextIndex;
        });
        setIsVisible(true);
      }, 300); // Match the animation duration
    }, TRANSITION_INTERVAL);

    return () => clearInterval(timer);
  }, []);

  const currentPair = vocabularyData[currentIndex];

  return (
    <div className="w-full h-screen overflow-hidden">
      <FlashcardDisplay pair={currentPair} isVisible={isVisible} />
    </div>
  );
}
