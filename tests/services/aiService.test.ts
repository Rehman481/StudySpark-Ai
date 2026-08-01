import { describe, it, expect, vi, beforeEach } from 'vitest';
import { generateFlashcards } from '@/services/aiService';

describe('AI Service', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('generates flashcards from text', async () => {
    const text = 'The quick brown fox jumps over the lazy dog.';
    const cards = await generateFlashcards(text);
    expect(cards).toHaveLength(5);
    expect(cards[0]).toHaveProperty('front');
    expect(cards[0]).toHaveProperty('back');
  });

  it('generates specified number of cards', async () => {
    const text = 'This is a test text for generating flashcards.';
    const cards = await generateFlashcards(text, { numCards: 3 });
    expect(cards).toHaveLength(3);
  });

  it('uses local mock data without calling the API on localhost', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch');
    const originalLocation = window.location;

    Object.defineProperty(window, 'location', {
      value: { hostname: 'localhost' },
      writable: true,
    });

    const cards = await generateFlashcards('Local dev should avoid the API call.', { numCards: 2 });

    expect(fetchSpy).not.toHaveBeenCalled();
    expect(cards).toHaveLength(2);

    Object.defineProperty(window, 'location', {
      value: originalLocation,
      writable: true,
    });
  });
});