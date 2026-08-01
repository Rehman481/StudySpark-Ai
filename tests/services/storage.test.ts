import { describe, it, expect, vi, beforeEach } from 'vitest';
import { getDecks, saveDeck, updateDeck, deleteDeck } from '@/services/storage';
import { Deck } from '@/types/deck';

describe('Storage Service', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  it('gets empty decks when no data', async () => {
    const decks = await getDecks();
    expect(decks).toEqual([]);
  });

  it('saves a deck', async () => {
    const deck: Omit<Deck, 'id'> = {
      name: 'Test Deck',
      flashcards: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    const saved = await saveDeck(deck);
    expect(saved.id).toBeDefined();
    expect(saved.name).toBe('Test Deck');
  });

  it('updates a deck', async () => {
    const deck: Omit<Deck, 'id'> = {
      name: 'Test Deck',
      flashcards: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    const saved = await saveDeck(deck);
    saved.name = 'Updated Deck';
    const updated = await updateDeck(saved);
    expect(updated.name).toBe('Updated Deck');
  });

  it('deletes a deck', async () => {
    const deck: Omit<Deck, 'id'> = {
      name: 'Test Deck',
      flashcards: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    const saved = await saveDeck(deck);
    await deleteDeck(saved.id);
    const decks = await getDecks();
    expect(decks).toHaveLength(0);
  });
});