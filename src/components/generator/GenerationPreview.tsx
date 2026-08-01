import React from 'react';
import { Flashcard } from '@/types/flashcard';
import { Button } from '../common/Button';
import { CheckCircle, RotateCcw } from 'lucide-react';

interface GenerationPreviewProps {
  flashcards: Flashcard[];
  onSave: () => void;
  onRegenerate: () => void;
}

export const GenerationPreview: React.FC<GenerationPreviewProps> = ({
  flashcards,
  onSave,
  onRegenerate,
}) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-secondary-200 p-6 animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <CheckCircle className="w-5 h-5 text-green-600" />
          <h3 className="font-semibold text-secondary-900">
            Generated {flashcards.length} Flashcards
          </h3>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="secondary" size="sm" onClick={onRegenerate}>
            <RotateCcw className="w-4 h-4 mr-1" />
            Regenerate
          </Button>
          <Button variant="primary" size="sm" onClick={onSave}>
            Save All
          </Button>
        </div>
      </div>

      <div className="max-h-[400px] overflow-y-auto space-y-4">
        {flashcards.map((card, index) => (
          <div
            key={index}
            className="flex items-start gap-4 p-4 bg-secondary-50 rounded-lg hover:bg-secondary-100 transition-colors"
          >
            <span className="flex-shrink-0 w-8 h-8 bg-primary-100 text-primary-600 rounded-full flex items-center justify-center text-sm font-semibold">
              {index + 1}
            </span>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-secondary-900">{card.front}</p>
              <p className="text-secondary-600 mt-1">{card.back}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};