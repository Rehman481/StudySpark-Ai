import { describe, it, expect, vi, beforeEach } from 'vitest';

const makeRes = () => {
  const res: any = {
    statusCode: 200,
    body: undefined,
    status(code: number) {
      this.statusCode = code;
      return this;
    },
    json(payload: any) {
      this.body = payload;
      return this;
    },
  };

  return res;
};

describe('generate flashcards API', () => {
  beforeEach(() => {
    vi.resetAllMocks();
    vi.unstubAllGlobals();
    delete process.env.GROQ_API_KEY;
    delete process.env.VITE_GROQ_API_KEY;
    delete process.env.VITE_OPENAI_API_KEY;
  });

  it('returns local fallback flashcards when the Groq API is unavailable', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({
      ok: false,
      text: vi.fn().mockResolvedValue('simulated groq failure'),
    }));

    const { default: handler } = await import('../../api/generate-flashcards');

    const req = {
      method: 'POST',
      body: {
        text: 'Photosynthesis converts light energy into chemical energy in plants.',
        numCards: 3,
        difficulty: 'medium',
      },
    };

    const res = makeRes();

    await handler(req as any, res as any);

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body.flashcards)).toBe(true);
    expect(res.body.flashcards.length).toBeGreaterThan(0);
  });
});
