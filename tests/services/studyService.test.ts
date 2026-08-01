import { describe, it, expect } from 'vitest';
import { calculateStudyStats, shuffleArray, getStudyProgress } from '@/services/studyService';
import { Flashcard } from '@/types/flashcard';

const mockFlashcards: Flashcard[] = [
  { id: '1', front: 'Front 1', back: 'Back 1' },
  { id: '2', front: 'Front 2', back: 'Back 2' },
  { id: '3', front: 'Front 3', back: 'Back 3' },
];

describe('Study Service', () => {
  it('calculates study stats correctly', () => {
    const knownIds = new Set(['1', '2']);
    const unknownIds = new Set(['3']);
    const stats = calculateStudyStats(mockFlashcards, knownIds, unknownIds);
    expect(stats.totalCards).toBe(3);
    expect(stats.knownCards).toBe(2);
    expect(stats.unknownCards).toBe(1);
    expect(stats.reviewedCards).toBe(3);
    expect(stats.progress).toBe(100);
  });

  it('shuffles array', () => {
    const original = [1, 2, 3, 4, 5];
    const shuffled = shuffleArray(original);
    expect(shuffled).not.toEqual(original);
    expect(shuffled.sort()).toEqual(original.sort());
  });

  it('calculates progress percentage', () => {
    expect(getStudyProgress(10, 5)).toBe(50);
    expect(getStudyProgress(10, 10)).toBe(100);
    expect(getStudyProgress(10, 0)).toBe(0);
  });
});