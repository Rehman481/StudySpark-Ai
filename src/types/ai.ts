import { Flashcard } from './flashcard';

export interface AIGenerationOptions {
  numCards: number;
  difficulty: 'easy' | 'medium' | 'hard';
  language?: string;
  includeExamples?: boolean;
}

export interface AIGenerationRequest {
  text: string;
  options: AIGenerationOptions;
}

export interface AIGenerationResponse {
  flashcards: Omit<Flashcard, 'id'>[];
  metadata: {
    model: string;
    generatedAt: string;
    processingTime: number;
  };
}