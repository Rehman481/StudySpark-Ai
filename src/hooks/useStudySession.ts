import { useState, useCallback, useEffect } from 'react';
import { Flashcard } from '@/types/flashcard';
import { StudyStats } from '@/types/study';
import { recordCardReview } from '@/utils/studyTracker';

export function useStudySession(flashcards: Flashcard[], deckId?: string) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [knownCards, setKnownCards] = useState<Set<string>>(new Set());
  const [unknownCards, setUnknownCards] = useState<Set<string>>(new Set());
  const [isComplete, setIsComplete] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [autoPlaySpeed, setAutoPlaySpeed] = useState(3000);

  const totalCards = flashcards.length;
  const reviewedCards = knownCards.size + unknownCards.size;
  const currentCard = flashcards[currentIndex];

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    if (isPlaying && currentCard && !isComplete) {
      timer = setTimeout(() => {
        handleNext();
      }, autoPlaySpeed);
    }
    return () => clearTimeout(timer);
  }, [isPlaying, currentIndex, autoPlaySpeed, currentCard, isComplete]);

  const handleKnow = useCallback(() => {
    if (!currentCard) return;

    if (deckId) {
      recordCardReview(deckId);
    }

    setKnownCards((prev) => new Set(prev).add(currentCard.id));
    setUnknownCards((prev) => {
      const newSet = new Set(prev);
      newSet.delete(currentCard.id);
      return newSet;
    });
    if (currentIndex >= totalCards - 1) {
      setIsComplete(true);
      setIsPlaying(false);
    } else {
      setCurrentIndex((prev) => prev + 1);
    }
  }, [currentCard, currentIndex, totalCards, deckId]);

  const handleDontKnow = useCallback(() => {
    if (!currentCard) return;

    if (deckId) {
      recordCardReview(deckId);
    }

    setUnknownCards((prev) => new Set(prev).add(currentCard.id));
    setKnownCards((prev) => {
      const newSet = new Set(prev);
      newSet.delete(currentCard.id);
      return newSet;
    });
    if (currentIndex >= totalCards - 1) {
      setIsComplete(true);
      setIsPlaying(false);
    } else {
      setCurrentIndex((prev) => prev + 1);
    }
  }, [currentCard, currentIndex, totalCards, deckId]);

  const handleNext = useCallback(() => {
    if (currentIndex < totalCards - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      setIsComplete(true);
      setIsPlaying(false);
    }
  }, [currentIndex, totalCards]);

  const handlePrevious = useCallback(() => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  }, [currentIndex]);

  const handleReset = useCallback(() => {
    setCurrentIndex(0);
    setKnownCards(new Set());
    setUnknownCards(new Set());
    setIsComplete(false);
    setIsPlaying(false);
  }, []);

  const togglePlayPause = useCallback(() => {
    if (isComplete) {
      handleReset();
    } else {
      setIsPlaying((prev) => !prev);
    }
  }, [isComplete, handleReset]);

  const stats: StudyStats = {
    totalCards,
    reviewedCards,
    knownCards: knownCards.size,
    unknownCards: unknownCards.size,
    progress: totalCards > 0 ? (reviewedCards / totalCards) * 100 : 0,
  };

  return {
    currentCard,
    currentIndex,
    isComplete,
    isPlaying,
    autoPlaySpeed,
    setAutoPlaySpeed,
    stats,
    handleKnow,
    handleDontKnow,
    handleNext,
    handlePrevious,
    handleReset,
    togglePlayPause,
  };
}