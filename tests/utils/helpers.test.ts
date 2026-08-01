import { describe, it, expect } from 'vitest';
import { formatDate, formatTime, truncateText, getInitials } from '@/utils/helpers';

describe('Helpers', () => {
  it('formats date correctly', () => {
    const date = new Date('2024-01-15T12:00:00Z');
    expect(formatDate(date)).toBe('Jan 15, 2024');
  });

  it('formats time correctly', () => {
    const date = new Date('2024-01-15T14:30:00Z');
    expect(formatTime(date)).toBe('02:30 PM');
  });

  it('truncates text', () => {
    expect(truncateText('Hello World', 5)).toBe('Hello...');
    expect(truncateText('Hello', 10)).toBe('Hello');
  });

  it('gets initials from name', () => {
    expect(getInitials('John Doe')).toBe('JD');
    expect(getInitials('Jane')).toBe('JA');
  });
});