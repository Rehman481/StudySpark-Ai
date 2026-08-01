import React, { useState, useEffect } from 'react';
import { Flashcard } from '@/types/flashcard';
import { Button } from '../common/Button';

interface FlashcardEditorProps {
  flashcard?: Flashcard;
  onSave: (flashcard: Omit<Flashcard, 'id'>) => void;
  onCancel: () => void;
}

export const FlashcardEditor: React.FC<FlashcardEditorProps> = ({
  flashcard,
  onSave,
  onCancel,
}) => {
  const [front, setFront] = useState('');
  const [back, setBack] = useState('');
  const [errors, setErrors] = useState<{ front?: string; back?: string }>({});

  useEffect(() => {
    if (flashcard) {
      setFront(flashcard.front);
      setBack(flashcard.back);
    }
  }, [flashcard]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { front?: string; back?: string } = {};

    if (!front.trim()) {
      newErrors.front = 'Front text is required';
    }
    if (!back.trim()) {
      newErrors.back = 'Back text is required';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSave({ front: front.trim(), back: back.trim() });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-secondary-700 mb-1">
          Front
        </label>
        <textarea
          value={front}
          onChange={(e) => {
            setFront(e.target.value);
            if (errors.front) setErrors({ ...errors, front: undefined });
          }}
          className="w-full px-4 py-2 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all duration-200 resize-none h-24"
          placeholder="Enter the front of the flashcard..."
        />
        {errors.front && (
          <p className="text-sm text-red-600 mt-1">{errors.front}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-secondary-700 mb-1">
          Back
        </label>
        <textarea
          value={back}
          onChange={(e) => {
            setBack(e.target.value);
            if (errors.back) setErrors({ ...errors, back: undefined });
          }}
          className="w-full px-4 py-2 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all duration-200 resize-none h-24"
          placeholder="Enter the back of the flashcard..."
        />
        {errors.back && (
          <p className="text-sm text-red-600 mt-1">{errors.back}</p>
        )}
      </div>

      <div className="flex items-center gap-3">
        <Button type="submit" variant="primary">
          {flashcard ? 'Update' : 'Add'} Flashcard
        </Button>
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
};