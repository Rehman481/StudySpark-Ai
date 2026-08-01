import { describe, it, expect } from 'vitest';
import { render, screen } from '@/test/test-utils';
import Dashboard from '@/pages/Dashboard';

describe('Dashboard', () => {
  it('renders dashboard page', async () => {
    render(<Dashboard />);
    expect(await screen.findByText('Dashboard')).toBeInTheDocument();
    expect(await screen.findByText('Create New Deck')).toBeInTheDocument();
  });
});