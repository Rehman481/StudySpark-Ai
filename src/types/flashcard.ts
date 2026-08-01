export interface Flashcard {
  id: string;
  front: string;
  back: string;
  createdAt?: string;
  updatedAt?: string;
  tags?: string[];
  difficulty?: 'easy' | 'medium' | 'hard';
}

export interface FlashcardFormData {
  front: string;
  back: string;
  tags?: string[];
  difficulty?: 'easy' | 'medium' | 'hard';
}