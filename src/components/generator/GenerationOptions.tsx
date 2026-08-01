import React from 'react';

interface GenerationOptionsProps {
  numCards: number;
  onNumCardsChange: (value: number) => void;
  difficulty: 'easy' | 'medium' | 'hard';
  onDifficultyChange: (value: 'easy' | 'medium' | 'hard') => void;
}

export const GenerationOptions: React.FC<GenerationOptionsProps> = ({
  numCards,
  onNumCardsChange,
  difficulty,
  onDifficultyChange,
}) => {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 bg-secondary-50 rounded-lg">
      <div className="flex items-center gap-3">
        <label className="text-sm font-medium text-secondary-700">Number of Cards:</label>
        <input
          type="number"
          min="1"
          max="20"
          value={numCards}
          onChange={(e) => onNumCardsChange(parseInt(e.target.value) || 1)}
          className="w-20 px-3 py-1 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
        />
      </div>

      <div className="flex items-center gap-3">
        <label className="text-sm font-medium text-secondary-700">Difficulty:</label>
        <div className="flex gap-2">
          {(['easy', 'medium', 'hard'] as const).map((level) => (
            <button
              key={level}
              type="button"
              onClick={() => onDifficultyChange(level)}
              className={`px-3 py-1 rounded-lg text-sm font-medium transition-colors ${
                difficulty === level
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-secondary-600 hover:bg-secondary-100 border border-secondary-200'
              }`}
            >
              {level.charAt(0).toUpperCase() + level.slice(1)}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};