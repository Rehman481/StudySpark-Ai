import { describe, it, expect } from 'vitest';
import { render, screen } from '@/test/test-utils';
import CreateFlashcards from '@/pages/CreateFlashcards';

describe('CreateFlashcards', () => {
  it('renders create flashcards page', () => {
    render(<CreateFlashcards />);
    expect(screen.getByText('Create Flashcards')).toBeInTheDocument();
    expect(screen.getByText('Deck Information')).toBeInTheDocument();
  });
});