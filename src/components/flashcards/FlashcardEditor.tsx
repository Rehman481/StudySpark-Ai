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
        <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
          Front
        </label>
        <textarea
          value={front}
          onChange={(e) => {
            setFront(e.target.value);
            if (errors.front) setErrors({ ...errors, front: undefined });
          }}
          className={`h-24 w-full resize-none rounded-lg border px-3.5 py-2 text-sm text-slate-900 outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-transparent focus:ring-2 dark:text-white dark:placeholder:text-slate-500 sm:px-4 sm:text-base ${
            errors.front
              ? 'border-red-400 bg-red-50/50 focus:ring-red-500 dark:border-red-500/50 dark:bg-red-500/5'
              : 'border-slate-300 bg-white focus:ring-cyan-500 dark:border-slate-700 dark:bg-slate-800/50'
          }`}
          placeholder="Enter the front of the flashcard..."
        />
        {errors.front && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.front}</p>
        )}
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">
          Back
        </label>
        <textarea
          value={back}
          onChange={(e) => {
            setBack(e.target.value);
            if (errors.back) setErrors({ ...errors, back: undefined });
          }}
          className={`h-24 w-full resize-none rounded-lg border px-3.5 py-2 text-sm text-slate-900 outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-transparent focus:ring-2 dark:text-white dark:placeholder:text-slate-500 sm:px-4 sm:text-base ${
            errors.back
              ? 'border-red-400 bg-red-50/50 focus:ring-red-500 dark:border-red-500/50 dark:bg-red-500/5'
              : 'border-slate-300 bg-white focus:ring-cyan-500 dark:border-slate-700 dark:bg-slate-800/50'
          }`}
          placeholder="Enter the back of the flashcard..."
        />
        {errors.back && (
          <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.back}</p>
        )}
      </div>

      <div className="flex flex-col-reverse gap-3 pt-1 sm:flex-row sm:items-center">
        <Button type="button" variant="secondary" onClick={onCancel} className="w-full sm:w-auto">
          Cancel
        </Button>
        <Button type="submit" variant="primary" className="w-full sm:w-auto">
          {flashcard ? 'Update' : 'Add'} Flashcard
        </Button>
      </div>
    </form>
  );
};