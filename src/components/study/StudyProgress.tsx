import React from 'react';

interface StudyProgressProps {
  totalCards: number;
  reviewedCards: number;
  knownCards: number;
  unknownCards: number;
}

export const StudyProgress: React.FC<StudyProgressProps> = ({
  totalCards,
  reviewedCards,
  knownCards,
  unknownCards,
}) => {
  const progressPercentage = totalCards > 0 ? (reviewedCards / totalCards) * 100 : 0;

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-secondary-900">Study Progress</h3>
        <span className="text-sm text-secondary-500">
          {reviewedCards} / {totalCards} reviewed
        </span>
      </div>

      <div className="w-full bg-secondary-200 rounded-full h-3 mb-4">
        <div
          className="bg-primary-600 h-3 rounded-full transition-all duration-300"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>

      <div className="flex items-center justify-between">
        <div className="text-center">
          <p className="text-2xl font-bold text-green-600">{knownCards}</p>
          <p className="text-sm text-secondary-500">Known</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-red-600">{unknownCards}</p>
          <p className="text-sm text-secondary-500">Need Review</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-secondary-900">{reviewedCards}</p>
          <p className="text-sm text-secondary-500">Reviewed</p>
        </div>
      </div>
    </div>
  );
};