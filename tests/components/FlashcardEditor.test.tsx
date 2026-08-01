import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@/test/test-utils';
import { FlashcardEditor } from '@/components/flashcards/FlashcardEditor';

describe('FlashcardEditor', () => {
  it('renders empty form for new flashcard', () => {
    render(<FlashcardEditor onSave={vi.fn()} onCancel={vi.fn()} />);
    expect(screen.getByPlaceholderText(/Enter the front/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Enter the back/i)).toBeInTheDocument();
    expect(screen.getByText('Add Flashcard')).toBeInTheDocument();
  });

  it('validates required fields', async () => {
    render(<FlashcardEditor onSave={vi.fn()} onCancel={vi.fn()} />);
    fireEvent.click(screen.getByText('Add Flashcard'));
    expect(await screen.findByText('Front text is required')).toBeInTheDocument();
    expect(await screen.findByText('Back text is required')).toBeInTheDocument();
  });
});