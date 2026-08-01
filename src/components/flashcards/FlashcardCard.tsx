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
        className={`relative min-h-[280px] w-full overflow-hidden rounded-2xl border shadow-xl transition-all duration-300 ${
          isFlipped
            ? 'border-violet-400/20 bg-gradient-to-br from-slate-900 via-violet-950/30 to-cyan-950/20 shadow-violet-950/20'
            : 'border-white/10 bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 shadow-black/20'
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
            <div className="flex min-h-[279px] flex-col">
              {/* Header */}
              <div className="flex items-center justify-between px-6 pt-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-500/10 text-sm font-bold text-cyan-300 ring-1 ring-cyan-400/20">
                    Q
                  </span>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">
                      Question
                    </p>

                    <p className="mt-0.5 text-[11px] text-slate-500">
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
                      className="rounded-xl p-2.5 text-slate-400 transition-all hover:bg-cyan-500/10 hover:text-cyan-300"
                    >
                      <Edit2 className="h-4 w-4" />
                    </button>
                  )}

                  {onDelete && (
                    <button
                      onClick={() => onDelete(flashcard.id)}
                      aria-label="Delete flashcard"
                      className="rounded-xl p-2.5 text-slate-400 transition-all hover:bg-red-500/10 hover:text-red-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Question */}
              <div className="flex flex-1 items-center justify-center px-8 py-8">
                <p className="max-w-xl text-center text-lg font-medium leading-relaxed text-slate-100">
                  {flashcard.front}
                </p>
              </div>

              {/* Footer */}
              <div className="border-t border-white/5 px-6 py-4">
                <button
                  onClick={handleFlip}
                  disabled={isAnimating}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-400/20 bg-cyan-500/5 py-2.5 text-sm font-medium text-cyan-300 transition-all duration-300 hover:border-cyan-400/40 hover:bg-cyan-500/10 active:scale-[0.98] disabled:pointer-events-none"
                >
                  <RotateCcw
                    className={`h-4 w-4 ${
                      isAnimating
                        ? 'animate-spin'
                        : ''
                    }`}
                  />

                  Show Answer
                </button>
              </div>
            </div>
          )}

          {/* ANSWER */}
          {isFlipped && (
            <div className="flex min-h-[279px] flex-col">
              {/* Header */}
              <div className="flex items-center justify-between px-6 pt-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/10 text-sm font-bold text-violet-300 ring-1 ring-violet-400/20">
                    A
                  </span>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-300">
                      Answer
                    </p>

                    <p className="mt-0.5 text-[11px] text-slate-500">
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
                      className="rounded-xl p-2.5 text-slate-400 transition-all hover:bg-violet-500/10 hover:text-violet-300"
                    >
                      <Edit2 className="h-4 w-4" />
                    </button>
                  )}

                  {onDelete && (
                    <button
                      onClick={() => onDelete(flashcard.id)}
                      aria-label="Delete flashcard"
                      className="rounded-xl p-2.5 text-slate-400 transition-all hover:bg-red-500/10 hover:text-red-400"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Answer */}
              <div className="flex flex-1 items-center justify-center px-8 py-8">
                <p className="max-w-xl text-center text-base leading-7 text-slate-200">
                  {flashcard.back}
                </p>
              </div>

              {/* Footer */}
              <div className="border-t border-white/5 px-6 py-4">
                <button
                  onClick={handleFlip}
                  disabled={isAnimating}
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-violet-400/20 bg-violet-500/5 py-2.5 text-sm font-medium text-violet-300 transition-all duration-300 hover:border-violet-400/40 hover:bg-violet-500/10 active:scale-[0.98] disabled:pointer-events-none"
                >
                  <RotateCcw
                    className={`h-4 w-4 ${
                      isAnimating
                        ? 'animate-spin'
                        : ''
                    }`}
                  />

                  Show Question
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Toggle Button */}
      <div className="mt-4 flex justify-center">
        <Button
          variant="secondary"
          size="sm"
          onClick={handleFlip}
          disabled={isAnimating}
          className="gap-2 border border-white/10 bg-slate-800/80 px-5 text-slate-200 shadow-lg transition-all duration-300 hover:border-cyan-400/20 hover:bg-slate-700 hover:text-white active:scale-95 disabled:pointer-events-none"
        >
          <RotateCcw
            className={`h-4 w-4 transition-transform duration-500 ${
              isAnimating
                ? 'rotate-180'
                : ''
            }`}
          />

          {isFlipped
            ? 'Show Question'
            : 'Show Answer'}
        </Button>
      </div>
    </div>
  );
};