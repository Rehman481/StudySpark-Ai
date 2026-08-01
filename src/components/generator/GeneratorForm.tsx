import React, { useState } from 'react';
import { Button } from '../common/Button';
import { GenerationOptions } from './GenerationOptions';
import { GenerationPreview } from './GenerationPreview';
import { generateFlashcards } from '@/services/aiService';
import { Flashcard } from '@/types/flashcard';

interface GeneratorFormProps {
  onGenerate: (flashcards: Flashcard[]) => void;
}

export const GeneratorForm: React.FC<GeneratorFormProps> = ({ onGenerate }) => {
  const [text, setText] = useState('');
  const [numCards, setNumCards] = useState(5);
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium');
  const [isLoading, setIsLoading] = useState(false);
  const [generatedCards, setGeneratedCards] = useState<Flashcard[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!text.trim()) {
      setError('Please enter some text to generate flashcards');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const cards = await generateFlashcards(text, { numCards, difficulty });
      setGeneratedCards(cards);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to generate flashcards');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = () => {
    if (generatedCards.length > 0) {
      onGenerate(generatedCards);
      setGeneratedCards([]);
      setText('');
    }
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-secondary-700 mb-1">
            Source Text
          </label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full px-4 py-3 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all duration-200 resize-none h-48"
            placeholder="Paste your study material here..."
          />
        </div>

        <GenerationOptions
          numCards={numCards}
          onNumCardsChange={setNumCards}
          difficulty={difficulty}
          onDifficultyChange={setDifficulty}
        />

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700 text-sm">
            {error}
          </div>
        )}

        <Button
          type="submit"
          variant="primary"
          size="lg"
          loading={isLoading}
          className="w-full"
        >
          {isLoading ? 'Generating...' : 'Generate Flashcards'}
        </Button>
      </form>

      {generatedCards.length > 0 && (
        <GenerationPreview
          flashcards={generatedCards}
          onSave={handleSave}
          onRegenerate={() => {
            setGeneratedCards([]);
            setText('');
          }}
        />
      )}
    </div>
  );
};