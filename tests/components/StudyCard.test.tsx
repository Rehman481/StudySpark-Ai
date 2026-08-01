import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@/test/test-utils';
import { StudyCard } from '@/components/study/StudyCard';
import { Flashcard } from '@/types/flashcard';

const mockFlashcard: Flashcard = {
  id: '1',
  front: 'Test Front',
  back: 'Test Back',
};

describe('StudyCard', () => {
  it('renders flashcard front', () => {
    render(
      <StudyCard
        flashcard={mockFlashcard}
        onNext={vi.fn()}
        onPrevious={vi.fn()}
        onKnow={vi.fn()}
        onDontKnow={vi.fn()}
        currentIndex={0}
        totalCards={1}
      />
    );
    expect(screen.getByText('Test Front')).toBeInTheDocument();
  });

  it('flips to show back', () => {
    render(
      <StudyCard
        flashcard={mockFlashcard}
        onNext={vi.fn()}
        onPrevious={vi.fn()}
        onKnow={vi.fn()}
        onDontKnow={vi.fn()}
        currentIndex={0}
        totalCards={1}
      />
    );
    fireEvent.click(screen.getByText('Show Back'));
    expect(screen.getByText('Test Back')).toBeInTheDocument();
  });

  it('resets the flip state when the active flashcard changes', () => {
    const { rerender } = render(
      <StudyCard
        flashcard={mockFlashcard}
        onNext={vi.fn()}
        onPrevious={vi.fn()}
        onKnow={vi.fn()}
        onDontKnow={vi.fn()}
        currentIndex={0}
        totalCards={2}
      />
    );

    fireEvent.click(screen.getByText('Show Back'));
    expect(screen.getByText('Test Back')).toBeInTheDocument();

    rerender(
      <StudyCard
        flashcard={{ id: '2', front: 'Next Front', back: 'Next Back' }}
        onNext={vi.fn()}
        onPrevious={vi.fn()}
        onKnow={vi.fn()}
        onDontKnow={vi.fn()}
        currentIndex={1}
        totalCards={2}
      />
    );

    expect(screen.getByText('Next Front')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /show back/i })).toBeInTheDocument();
  });
});