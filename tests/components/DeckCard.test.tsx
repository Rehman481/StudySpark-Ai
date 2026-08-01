import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@/test/test-utils';
import { DeckCard } from '@/components/decks/DeckCard';
import { Deck } from '@/types/deck';

const mockDeck: Deck = {
  id: '1',
  name: 'Test Deck',
  description: 'Test Description',
  flashcards: [],
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
};

describe('DeckCard', () => {
  it('renders deck information', () => {
    render(<DeckCard deck={mockDeck} />);
    expect(screen.getByText('Test Deck')).toBeInTheDocument();
    expect(screen.getByText('Test Description')).toBeInTheDocument();
    expect(screen.getByText('0 cards')).toBeInTheDocument();
  });

  it('handles delete action', () => {
    const onDelete = vi.fn();
    render(<DeckCard deck={mockDeck} onDelete={onDelete} />);
    const deleteButton = screen.getByRole('button', { name: /delete/i });
    fireEvent.click(deleteButton);
    expect(onDelete).toHaveBeenCalledWith('1');
  });
});