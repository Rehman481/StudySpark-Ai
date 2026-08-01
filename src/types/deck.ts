import { Flashcard } from './flashcard';

export interface Deck {
  id: string;
  name: string;
  description?: string;
  flashcards: Flashcard[];
  createdAt: string;
  updatedAt: string;
  color?: 'blue' | 'green' | 'purple' | 'orange' | 'red' | 'teal';
}

export interface DeckStats {
  totalCards: number;
  cardsStudied: number;
  lastStudied?: string;
}