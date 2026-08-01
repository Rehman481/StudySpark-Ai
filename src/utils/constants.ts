export const APP_NAME = 'StudySpark AI';
export const APP_DESCRIPTION = 'Generate AI-powered flashcards instantly from any text';

export const DIFFICULTY_LEVELS = ['easy', 'medium', 'hard'] as const;
export type DifficultyLevel = typeof DIFFICULTY_LEVELS[number];

export const DECK_COLORS = ['blue', 'green', 'purple', 'orange', 'red', 'teal'] as const;
export type DeckColor = typeof DECK_COLORS[number];

export const CARD_LIMITS = {
  MIN_CARDS_PER_DECK: 1,
  MAX_CARDS_PER_DECK: 200,
  MIN_CARDS_GENERATE: 1,
  MAX_CARDS_GENERATE: 20,
};

export const STUDY_SPEEDS = {
  SLOW: 2000,
  MEDIUM: 3000,
  FAST: 5000,
  VERY_FAST: 8000,
} as const;

export const STORAGE_KEYS = {
  DECKS: 'studyspark_decks',
  SETTINGS: 'studyspark_settings',
  STUDY_SESSION: 'studyspark_study_session',
} as const;

export const ROUTES = {
  HOME: '/',
  DASHBOARD: '/dashboard',
  CREATE: '/create',
  DECKS: '/decks',
  DECK_DETAILS: '/decks/:id',
  STUDY: '/study/:id',
  NOT_FOUND: '*',
} as const;