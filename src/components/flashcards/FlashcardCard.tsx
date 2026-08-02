import React, { useState } from 'react';
import { Edit2, Trash2, RotateCcw } from 'lucide-react';
import { Flashcard } from '@/types/flashcard';
import { Button } from '../common/Button';

interface FlashcardCardProps {
  flashcard: Flashcard;
  onEdit?: (flashcard: Flashcard) => void;
  onDelete?: (id: string) => void;
}

export const FlashcardCard: React.FC<FlashcardCardProps> = ({
  flashcard,
  onEdit,
  onDelete,
}) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleFlip = () => {
    if (isAnimating) return;

    setIsAnimating(true);

    setTimeout(() => {
      setIsFlipped((previous) => !previous);
    }, 200);

    setTimeout(() => {
      setIsAnimating(false);
    }, 500);
  };

  return (
    <div className="group w-full">
      {/* Card */}
      <div
        className={`relative min-h-[240px] w-full overflow-hidden rounded-2xl border shadow-xl transition-all duration-300 sm:min-h-[280px] ${
          isFlipped
            ? 'border-violet-300 bg-gradient-to-br from-white via-violet-50 to-cyan-50 shadow-violet-200/50 dark:border-violet-400/20 dark:from-slate-900 dark:via-violet-950/30 dark:to-cyan-950/20 dark:shadow-violet-950/20'
            : 'border-slate-200 bg-gradient-to-br from-white via-slate-50 to-slate-100 shadow-slate-200/50 dark:border-white/10 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800 dark:shadow-black/20'
        }`}
      >
        {/* Top Accent */}
        <div
          className={`h-1 w-full transition-all duration-500 ${
            isFlipped
              ? 'bg-gradient-to-r from-violet-400 via-fuchsia-500 to-cyan-400'
              : 'bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500'
          }`}
        />

        {/* Animated Content */}
        <div
          key={isFlipped ? 'answer' : 'question'}
          className="animate-card-flip"
        >
          {/* QUESTION */}
          {!isFlipped && (
            <div className="flex min-h-[239px] flex-col sm:min-h-[279px]">
              {/* Header */}
              <div className="flex items-center justify-between px-4 pt-4 sm:px-6 sm:pt-5">
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 text-sm font-bold text-cyan-600 ring-1 ring-cyan-400/30 dark:text-cyan-300 dark:ring-cyan-400/20 sm:h-9 sm:w-9">
                    Q
                  </span>

                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-300 sm:text-xs">
                      Question
                    </p>

                    <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-500">
                      Flashcard front
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1">
                  {onEdit && (
                    <button
                      onClick={() => onEdit(flashcard)}
                      aria-label="Edit flashcard"
                      className="rounded-xl p-2 text-slate-500 transition-all hover:bg-cyan-500/10 hover:text-cyan-600 dark:text-slate-400 dark:hover:text-cyan-300 sm:p-2.5"
                    >
                      <Edit2 className="h-4 w-4" />
                    </button>
                  )}

                  {onDelete && (
                    <button
                      onClick={() => onDelete(flashcard.id)}
                      aria-label="Delete flashcard"
                      className="rounded-xl p-2 text-slate-500 transition-all hover:bg-red-500/10 hover:text-red-500 dark:text-slate-400 dark:hover:text-red-400 sm:p-2.5"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Question */}
              <div className="flex flex-1 items-center justify-center px-5 py-6 sm:px-8 sm:py-8">
                <p className="max-w-xl text-center text-base font-medium leading-relaxed text-slate-800 dark:text-slate-100 sm:text-lg">
                  {flashcard.front}
                </p>
              </div>
            </div>
          )}

          {/* ANSWER */}
          {isFlipped && (
            <div className="flex min-h-[239px] flex-col sm:min-h-[279px]">
              {/* Header */}
              <div className="flex items-center justify-between px-4 pt-4 sm:px-6 sm:pt-5">
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-sm font-bold text-violet-600 ring-1 ring-violet-400/30 dark:text-violet-300 dark:ring-violet-400/20 sm:h-9 sm:w-9">
                    A
                  </span>

                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-violet-600 dark:text-violet-300 sm:text-xs">
                      Answer
                    </p>

                    <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-500">
                      Flashcard back
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-1">
                  {onEdit && (
                    <button
                      onClick={() => onEdit(flashcard)}
                      aria-label="Edit flashcard"
                      className="rounded-xl p-2 text-slate-500 transition-all hover:bg-violet-500/10 hover:text-violet-600 dark:text-slate-400 dark:hover:text-violet-300 sm:p-2.5"
                    >
                      <Edit2 className="h-4 w-4" />
                    </button>
                  )}

                  {onDelete && (
                    <button
                      onClick={() => onDelete(flashcard.id)}
                      aria-label="Delete flashcard"
                      className="rounded-xl p-2 text-slate-500 transition-all hover:bg-red-500/10 hover:text-red-500 dark:text-slate-400 dark:hover:text-red-400 sm:p-2.5"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Answer */}
              <div className="flex flex-1 items-center justify-center px-5 py-6 sm:px-8 sm:py-8">
                <p className="max-w-xl text-center text-sm leading-relaxed text-slate-700 dark:text-slate-200 sm:text-base sm:leading-7">
                  {flashcard.back}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Toggle Button */}
      <div className="mt-4 flex justify-center">
        <Button
          variant="secondary"
          size="sm"
          onClick={handleFlip}
          disabled={isAnimating}
          className="gap-2 border border-slate-200 bg-white px-5 text-slate-700 shadow-lg transition-all duration-300 hover:border-cyan-400/40 hover:bg-slate-50 hover:text-slate-900 active:scale-95 disabled:pointer-events-none dark:border-white/10 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:border-cyan-400/20 dark:hover:bg-slate-700 dark:hover:text-white"
        >
          <RotateCcw
            className={`h-4 w-4 transition-transform duration-500 ${
              isAnimating ? 'rotate-180' : ''
            }`}
          />

          {isFlipped ? 'Show Question' : 'Show Answer'}
        </Button>
      </div>
    </div>
  );
};