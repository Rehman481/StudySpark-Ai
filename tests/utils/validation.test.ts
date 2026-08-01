import { describe, it, expect } from 'vitest';
import { validateEmail, validatePassword, validateDeckName } from '@/utils/validation';

describe('Validation', () => {
  it('validates email', () => {
    expect(validateEmail('test@example.com')).toBe(true);
    expect(validateEmail('invalid-email')).toBe(false);
    expect(validateEmail('test@')).toBe(false);
  });

  it('validates password', () => {
    const result = validatePassword('Password123');
    expect(result.isValid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  it('validates deck name', () => {
    const valid = validateDeckName('My Deck');
    expect(valid.isValid).toBe(true);
    const empty = validateDeckName('');
    expect(empty.isValid).toBe(false);
    expect(empty.error).toBe('Deck name is required');
  });
});