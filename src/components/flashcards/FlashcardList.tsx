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
      <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-10 text-center dark:border-slate-700 dark:bg-slate-900/50 sm:py-12">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-cyan-100 dark:bg-cyan-500/10 sm:h-16 sm:w-16">
          <BookOpen className="h-7 w-7 text-cyan-600 dark:text-cyan-300 sm:h-8 sm:w-8" />
        </div>
        <h3 className="mb-2 text-base font-semibold text-slate-900 dark:text-white sm:text-lg">
          No flashcards yet
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-400 sm:text-base">
          Add your first flashcard to get started!
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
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