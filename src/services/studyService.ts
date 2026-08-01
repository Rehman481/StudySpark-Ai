import { Flashcard } from '@/types/flashcard';
import { StudyStats } from '@/types/study';

export function calculateStudyStats(
  flashcards: Flashcard[],
  knownCardIds: Set<string>,
  unknownCardIds: Set<string>
): StudyStats {
  const totalCards = flashcards.length;
  const reviewedCards = knownCardIds.size + unknownCardIds.size;
  const knownCards = knownCardIds.size;
  const unknownCards = unknownCardIds.size;
  const progress = totalCards > 0 ? (reviewedCards / totalCards) * 100 : 0;

  return {
    totalCards,
    reviewedCards,
    knownCards,
    unknownCards,
    progress,
  };
}

export function getCardsForReview(
  flashcards: Flashcard[],
  unknownCardIds: Set<string>
): Flashcard[] {
  return flashcards.filter((card) => unknownCardIds.has(card.id));
}

export function getKnownCards(
  flashcards: Flashcard[],
  knownCardIds: Set<string>
): Flashcard[] {
  return flashcards.filter((card) => knownCardIds.has(card.id));
}

export function getNextCard(
  flashcards: Flashcard[],
  currentIndex: number
): Flashcard | null {
  if (currentIndex >= 0 && currentIndex < flashcards.length) {
    return flashcards[currentIndex];
  }
  return null;
}

export function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function getStudyProgress(
  totalCards: number,
  reviewedCards: number
): number {
  return totalCards > 0 ? (reviewedCards / totalCards) * 100 : 0;
}