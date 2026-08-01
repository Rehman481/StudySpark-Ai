import { Flashcard } from './flashcard';

export interface StudyStats {
  totalCards: number;
  reviewedCards: number;
  knownCards: number;
  unknownCards: number;
  progress: number;
}

export interface StudySession {
  currentCard: Flashcard | null;
  currentIndex: number;
  isComplete: boolean;
  isPlaying: boolean;
  autoPlaySpeed: number;
  stats: StudyStats;
}

export interface StudyResult {
  cardId: string;
  isKnown: boolean;
  timestamp: string;
}