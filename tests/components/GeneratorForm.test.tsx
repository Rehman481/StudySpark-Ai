import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@/test/test-utils';
import { GeneratorForm } from '@/components/generator/GeneratorForm';

describe('GeneratorForm', () => {
  it('renders the form', () => {
    render(<GeneratorForm onGenerate={vi.fn()} />);
    expect(screen.getByPlaceholderText(/Paste your study material/i)).toBeInTheDocument();
    expect(screen.getByText('Generate Flashcards')).toBeInTheDocument();
  });

  it('validates empty input', async () => {
    render(<GeneratorForm onGenerate={vi.fn()} />);
    fireEvent.click(screen.getByText('Generate Flashcards'));
    await waitFor(() => {
      expect(screen.getByText(/Please enter some text/i)).toBeInTheDocument();
    });
  });
});