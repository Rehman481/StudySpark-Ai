import React from 'react';
import { BookOpen } from 'lucide-react';
import { Flashcard } from '@/types/flashcard';
import { FlashcardCard } from './FlashcardCard';

interface FlashcardListProps {
  flashcards: Flashcard[];
  onEdit?: (flashcard: Flashcard) => void;
  onDelete?: (id: string) => void;
}

export const FlashcardList: React.FC<FlashcardListProps> = ({
  flashcards,
  onEdit,
  onDelete,
}) => {
  if (flashcards.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="mx-auto w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mb-4">
          <BookOpen className="w-8 h-8 text-primary-600" />
        </div>
        <h3 className="text-lg font-semibold text-secondary-900 mb-2">No flashcards yet</h3>
        <p className="text-secondary-600">Add your first flashcard to get started!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {flashcards.map((flashcard) => (
        <FlashcardCard
          key={flashcard.id}
          flashcard={flashcard}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};