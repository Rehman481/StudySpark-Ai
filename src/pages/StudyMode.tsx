import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { StudyCard } from '@/components/study/StudyCard';
import { StudyControls } from '@/components/study/StudyControls';
import { StudyProgress } from '@/components/study/StudyProgress';
import { StudyResults } from '@/components/study/StudyResults';
import { useStudySession } from '@/hooks/useStudySession';
import { getDeck } from '@/services/storage';
import { Deck } from '@/types/deck';
import { ArrowLeft } from 'lucide-react';

const StudyMode: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [deck, setDeck] = useState<Deck | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (id) {
      loadDeck(id);
    }
  }, [id]);

  const loadDeck = async (deckId: string) => {
    try {
      const foundDeck = await getDeck(deckId);
      if (foundDeck) {
        setDeck(foundDeck);
      } else {
        navigate('/decks');
      }
    } catch (error) {
      console.error('Error loading deck:', error);
      navigate('/decks');
    } finally {
      setIsLoading(false);
    }
  };

  const {
    currentCard,
    currentIndex,
    isComplete,
    isPlaying,
    autoPlaySpeed,
    setAutoPlaySpeed,
    stats,
    handleKnow,
    handleDontKnow,
    handleNext,
    handlePrevious,
    handleReset,
    togglePlayPause,
  } = useStudySession(deck?.flashcards || []);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse space-y-6">
          <div className="h-8 w-48 rounded bg-slate-200 dark:bg-slate-800"></div>

          <div className="h-64 rounded-xl bg-slate-200 dark:bg-slate-800"></div>
        </div>
      </div>
    );
  }

  if (!deck) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-slate-500 dark:text-slate-400">
          Deck not found.
        </p>
      </div>
    );
  }

  if (deck.flashcards.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h2 className="mb-4 text-2xl font-bold text-slate-900 dark:text-white">
          No Cards to Study
        </h2>

        <p className="mb-6 text-slate-600 dark:text-slate-300">
          This deck doesn't have any flashcards yet.
        </p>

        <button
          onClick={() => navigate(`/decks/${deck.id}`)}
          className="text-primary-600 transition-colors hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
        >
          Add some cards
        </button>
      </div>
    );
  }

  if (isComplete) {
    return (
      <div className="container mx-auto px-4 py-8">
        <button
          onClick={() => navigate(`/decks/${deck.id}`)}
          className="mb-8 flex items-center gap-2 text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
        >
          <ArrowLeft className="h-5 w-5" />
          Back to Deck
        </button>

        <StudyResults
          totalCards={stats.totalCards}
          knownCards={stats.knownCards}
          unknownCards={stats.unknownCards}
          onRestart={handleReset}
          deckId={deck.id}
        />
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-4xl px-4 py-8">
      <button
        onClick={() => navigate(`/decks/${deck.id}`)}
        className="mb-8 flex items-center gap-2 text-slate-600 transition-colors hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
      >
        <ArrowLeft className="h-5 w-5" />
        Back to Deck
      </button>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          {currentCard && (
            <StudyCard
              flashcard={currentCard}
              onNext={handleNext}
              onPrevious={handlePrevious}
              onKnow={handleKnow}
              onDontKnow={handleDontKnow}
              currentIndex={currentIndex}
              totalCards={stats.totalCards}
            />
          )}
        </div>

        <div className="lg:col-span-1">
          <StudyProgress
            totalCards={stats.totalCards}
            reviewedCards={stats.reviewedCards}
            knownCards={stats.knownCards}
            unknownCards={stats.unknownCards}
          />

          <div className="mt-6">
            <StudyControls
              isPlaying={isPlaying}
              onPlayPause={togglePlayPause}
              onReset={handleReset}
              onNext={handleNext}
              onPrevious={handlePrevious}
              canGoNext={currentIndex < stats.totalCards - 1}
              canGoPrevious={currentIndex > 0}
              autoPlaySpeed={autoPlaySpeed}
              onSpeedChange={setAutoPlaySpeed}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudyMode;