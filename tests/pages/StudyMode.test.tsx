import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import StudyMode from '@/pages/StudyMode';

vi.mock('@/services/storage', () => ({
  getDeck: vi.fn().mockResolvedValue({
    id: '1',
    name: 'Test Deck',
    flashcards: [
      { id: '1', front: 'Front 1', back: 'Back 1' },
      { id: '2', front: 'Front 2', back: 'Back 2' },
    ],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }),
}));

describe('StudyMode', () => {
  it('renders study mode page', async () => {
    render(
      <MemoryRouter
        initialEntries={['/study/1']}
        future={{
          v7_startTransition: true,
          v7_relativeSplatPath: true,
        }}
      >
        <Routes>
          <Route path="/study/:id" element={<StudyMode />} />
        </Routes>
      </MemoryRouter>
    );
    expect(await screen.findByText('Back to Deck')).toBeInTheDocument();
  });
});