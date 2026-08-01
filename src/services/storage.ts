import { Deck } from '@/types/deck';
import { Flashcard } from '@/types/flashcard';

const STORAGE_KEY = 'studyspark_decks';

export async function getDecks(): Promise<Deck[]> {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    const decks = JSON.parse(data);
    // Ensure all decks have the flashcards property
    return decks.map((deck: any) => ({
      ...deck,
      flashcards: deck.flashcards || [],
    }));
  } catch (error) {
    console.error('Error getting decks:', error);
    return [];
  }
}

export async function getDeck(id: string): Promise<Deck | null> {
  try {
    const decks = await getDecks();
    const deck = decks.find((d) => d.id === id);
    return deck || null;
  } catch (error) {
    console.error('Error getting deck:', error);
    return null;
  }
}

export async function saveDeck(deck: Omit<Deck, 'id'>): Promise<Deck> {
  try {
    const decks = await getDecks();
    const newDeck: Deck = {
      ...deck,
      id: `deck_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      flashcards: deck.flashcards || [],
    };
    decks.push(newDeck);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(decks));
    return newDeck;
  } catch (error) {
    console.error('Error saving deck:', error);
    throw new Error('Failed to save deck');
  }
}

export async function updateDeck(deck: Deck): Promise<Deck> {
  try {
    const decks = await getDecks();
    const index = decks.findIndex((d) => d.id === deck.id);
    if (index === -1) {
      throw new Error('Deck not found');
    }
    decks[index] = {
      ...deck,
      updatedAt: new Date().toISOString(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(decks));
    return decks[index];
  } catch (error) {
    console.error('Error updating deck:', error);
    throw new Error('Failed to update deck');
  }
}

export async function deleteDeck(id: string): Promise<void> {
  try {
    const decks = await getDecks();
    const filtered = decks.filter((d) => d.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Error deleting deck:', error);
    throw new Error('Failed to delete deck');
  }
}

export async function addFlashcard(deckId: string, flashcard: Omit<Flashcard, 'id'>): Promise<Flashcard> {
  try {
    const deck = await getDeck(deckId);
    if (!deck) {
      throw new Error('Deck not found');
    }
    const newCard: Flashcard = {
      ...flashcard,
      id: `card_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    };
    deck.flashcards.push(newCard);
    await updateDeck(deck);
    return newCard;
  } catch (error) {
    console.error('Error adding flashcard:', error);
    throw new Error('Failed to add flashcard');
  }
}

export async function updateFlashcard(deckId: string, flashcard: Flashcard): Promise<Flashcard> {
  try {
    const deck = await getDeck(deckId);
    if (!deck) {
      throw new Error('Deck not found');
    }
    const index = deck.flashcards.findIndex((c) => c.id === flashcard.id);
    if (index === -1) {
      throw new Error('Flashcard not found');
    }
    deck.flashcards[index] = flashcard;
    await updateDeck(deck);
    return flashcard;
  } catch (error) {
    console.error('Error updating flashcard:', error);
    throw new Error('Failed to update flashcard');
  }
}

export async function deleteFlashcard(deckId: string, cardId: string): Promise<void> {
  try {
    const deck = await getDeck(deckId);
    if (!deck) {
      throw new Error('Deck not found');
    }
    deck.flashcards = deck.flashcards.filter((c) => c.id !== cardId);
    await updateDeck(deck);
  } catch (error) {
    console.error('Error deleting flashcard:', error);
    throw new Error('Failed to delete flashcard');
  }
}