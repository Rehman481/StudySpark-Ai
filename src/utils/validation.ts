export function validateEmail(email: string): boolean {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

export function validatePassword(password: string): {
  isValid: boolean;
  errors: string[];
} {
  const errors: string[] = [];
  if (password.length < 8) {
    errors.push('Password must be at least 8 characters');
  }
  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter');
  }
  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter');
  }
  if (!/[0-9]/.test(password)) {
    errors.push('Password must contain at least one number');
  }
  return { isValid: errors.length === 0, errors };
}

export function validateDeckName(name: string): {
  isValid: boolean;
  error?: string;
} {
  if (!name || name.trim().length === 0) {
    return { isValid: false, error: 'Deck name is required' };
  }
  if (name.length > 50) {
    return { isValid: false, error: 'Deck name must be less than 50 characters' };
  }
  return { isValid: true };
}

export function validateFlashcard(front: string, back: string): {
  isValid: boolean;
  errors: { front?: string; back?: string };
} {
  const errors: { front?: string; back?: string } = {};
  if (!front || front.trim().length === 0) {
    errors.front = 'Front text is required';
  }
  if (!back || back.trim().length === 0) {
    errors.back = 'Back text is required';
  }
  return { isValid: Object.keys(errors).length === 0, errors };
}

export function sanitizeInput(input: string): string {
  return input.trim().replace(/[<>]/g, '');
}