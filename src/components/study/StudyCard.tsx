import React, { useState, useEffect } from 'react';
import { Flashcard } from '@/types/flashcard';
import { Button } from '../common/Button';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface StudyCardProps {
  flashcard: Flashcard;
  onNext: () => void;
  onPrevious: () => void;
  onKnow: () => void;
  onDontKnow: () => void;
  currentIndex: number;
  totalCards: number;
}

export const StudyCard: React.FC<StudyCardProps> = ({
  flashcard,
  onNext,
  onPrevious,
  onKnow,
  onDontKnow,
  currentIndex,
  totalCards,
}) => {
  const [isFlipped, setIsFlipped] = useState(false);

  useEffect(() => {
    setIsFlipped(false);
  }, [flashcard.id]);

  const handleFlip = () => {
    setIsFlipped((prev) => !prev);
  };

  const handleKnow = () => {
    setIsFlipped(false);
    onKnow();
  };

  const handleDontKnow = () => {
    setIsFlipped(false);
    onDontKnow();
  };

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm uppercase tracking-[0.2em] text-slate-400">
          Card {currentIndex + 1} of {totalCards}
        </p>
        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={onPrevious}
            disabled={currentIndex === 0}
            className="border border-white/10 bg-slate-800/80 text-slate-100 hover:bg-slate-700"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="secondary"
            size="sm"
            onClick={onNext}
            disabled={currentIndex === totalCards - 1}
            className="border border-white/10 bg-slate-800/80 text-slate-100 hover:bg-slate-700"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="futuristic-panel relative min-h-[300px] p-8">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-violet-500/5" />
        <button
          onClick={handleFlip}
          className="absolute right-4 top-4 rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-200 transition hover:bg-cyan-500/20"
        >
          {isFlipped ? 'Show Front' : 'Show Back'}
        </button>

        <div className="relative flex min-h-[220px] items-center justify-center text-center">
          <div>
            <p className="mb-4 text-2xl font-semibold text-white">
              {isFlipped ? flashcard.back : flashcard.front}
            </p>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-400">
              {isFlipped ? 'Back' : 'Front'}
            </p>
          </div>
        </div>

        <div className="absolute bottom-4 right-4 flex items-center gap-2">
          <span className="text-xs text-slate-400">Tap to flip</span>
        </div>
      </div>

      {isFlipped && (
        <div className="mt-6 flex items-center justify-center gap-4">
          <Button variant="danger" size="lg" onClick={handleDontKnow}>
            Don't Know
          </Button>
          <Button variant="primary" size="lg" onClick={handleKnow}>
            Know It
          </Button>
        </div>
      )}
    </div>
  );
};