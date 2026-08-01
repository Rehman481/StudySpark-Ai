import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../common/Button';
import { CheckCircle, XCircle, RotateCcw, Home } from 'lucide-react';

interface StudyResultsProps {
  totalCards: number;
  knownCards: number;
  unknownCards: number;
  onRestart: () => void;
  deckId: string;
}

export const StudyResults: React.FC<StudyResultsProps> = ({
  totalCards,
  knownCards,
  unknownCards,
  onRestart,
  deckId,
}) => {
  const score = totalCards > 0 ? Math.round((knownCards / totalCards) * 100) : 0;

  return (
    <div className="max-w-md mx-auto bg-white rounded-xl shadow-lg p-8 text-center">
      <div className="mb-6">
        <div className="mx-auto w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center">
          {score >= 70 ? (
            <CheckCircle className="w-10 h-10 text-green-600" />
          ) : (
            <XCircle className="w-10 h-10 text-red-600" />
          )}
        </div>
      </div>

      <h3 className="text-2xl font-bold text-secondary-900 mb-2">Study Complete!</h3>
      <p className="text-secondary-600 mb-6">
        You've reviewed all {totalCards} cards.
      </p>

      <div className="flex items-center justify-center gap-8 mb-6">
        <div>
          <p className="text-3xl font-bold text-primary-600">{score}%</p>
          <p className="text-sm text-secondary-500">Score</p>
        </div>
        <div>
          <p className="text-3xl font-bold text-green-600">{knownCards}</p>
          <p className="text-sm text-secondary-500">Known</p>
        </div>
        <div>
          <p className="text-3xl font-bold text-red-600">{unknownCards}</p>
          <p className="text-sm text-secondary-500">Need Review</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Button variant="primary" onClick={onRestart}>
          <RotateCcw className="w-4 h-4 mr-2" />
          Study Again
        </Button>
        <Link to={`/decks/${deckId}`}>
          <Button variant="secondary">
            <Home className="w-4 h-4 mr-2" />
            Back to Deck
          </Button>
        </Link>
      </div>
    </div>
  );
};