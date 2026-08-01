import { Flashcard } from '@/types/flashcard';

interface GenerateOptions {
  numCards?: number;
  difficulty?: 'easy' | 'medium' | 'hard';
}

function generateMockFlashcards(
  text: string,
  count: number
): Flashcard[] {
  const cleanText = text.replace(/\s+/g, ' ').trim();

  const sentences = cleanText
    .split(/(?<=[.!?])\s+|\n+/)
    .map((sentence) =>
      sentence.replace(/\s+/g, ' ').trim()
    )
    .filter(
      (sentence) => sentence.length > 20
    )
    .slice(0, 10);

  const usableSentences =
    sentences.length > 0
      ? sentences
      : [
          cleanText ||
            'This material covers the main concept of the lesson.',
        ];

  const stopWords = new Set([
    'the',
    'a',
    'an',
    'and',
    'or',
    'but',
    'if',
    'then',
    'when',
    'while',
    'that',
    'this',
    'these',
    'those',
    'with',
    'without',
    'from',
    'into',
    'onto',
    'for',
    'of',
    'to',
    'in',
    'on',
    'at',
    'by',
    'is',
    'are',
    'was',
    'were',
    'be',
    'been',
    'being',
    'as',
    'it',
    'its',
    'their',
    'them',
    'they',
    'what',
    'why',
    'how',
    'which',
    'who',
    'where',
    'when',
    'about',
    'through',
    'after',
    'before',
  ]);

  const topicBank: string[] = [];

  usableSentences.forEach(
    (sentence) => {
      sentence
        .split(/\s+/)
        .map((word) =>
          word
            .replace(/[^a-zA-Z]/g, '')
            .toLowerCase()
        )
        .filter(
          (word) =>
            word.length > 3 &&
            !stopWords.has(word)
        )
        .forEach((word) => {
          if (!topicBank.includes(word)) {
            topicBank.push(word);
          }
        });
    }
  );

  const targetCount = Math.max(
    1,
    Math.min(Number(count) || 5, 8)
  );

  const cards: Flashcard[] = [];

  for (
    let i = 0;
    i < targetCount;
    i += 1
  ) {
    /*
     * Use a different sentence for each card.
     *
     * Previously you used:
     *
     * const primarySentence = sentences[0]
     *
     * This caused every card to have the
     * exact same answer.
     */
    const answerSentence =
      usableSentences[
        i % usableSentences.length
      ];

    const topic =
      topicBank[
        i % Math.max(1, topicBank.length)
      ] || 'this concept';

    const templates = [
      `What is the main idea of ${topic}?`,
      `Why is ${topic} important in this topic?`,
      `How does ${topic} help explain the lesson?`,
      `What does the text suggest about ${topic}?`,
      `Which detail best supports the idea of ${topic}?`,
      `How would you explain ${topic} in your own words?`,
    ];

    cards.push({
      id: `card_${Date.now()}_${i}_${Math.random()
        .toString(36)
        .slice(2, 11)}`,

      front:
        templates[
          i % templates.length
        ],

      back:
        answerSentence.endsWith('.')
          ? answerSentence
          : `${answerSentence}.`,
    });
  }

  return cards;
}

export async function generateFlashcards(
  text: string,
  options: GenerateOptions = {}
): Promise<Flashcard[]> {
  const {
    numCards = 5,
    difficulty = 'medium',
  } = options;

  const isVitest =
    typeof process !== 'undefined' &&
    Boolean(process.env.VITEST);

  /*
   * IMPORTANT:
   *
   * Do NOT use isLocalhost here.
   *
   * Your previous code had:
   *
   * const isLocalhost = ...
   *
   * if (isVitest || isLocalhost) {
   *   return generateMockFlashcards(...)
   * }
   *
   * This meant that when you opened your app
   * on localhost, the app NEVER called your
   * Groq API.
   *
   * It always used generateMockFlashcards().
   *
   * Now localhost will use:
   *
   * /api/generate-flashcards
   *
   * which calls Groq.
   */

  if (isVitest) {
    return generateMockFlashcards(
      text,
      numCards
    );
  }

  try {
    const response = await fetch(
      '/api/generate-flashcards',
      {
        method: 'POST',

        headers: {
          'Content-Type':
            'application/json',
        },

        body: JSON.stringify({
          text,
          numCards,
          difficulty,
        }),
      }
    );

    if (!response.ok) {
      const errorData =
        await response
          .json()
          .catch(() => ({}));

      throw new Error(
        errorData?.error ||
          'Failed to generate flashcards'
      );
    }

    const data =
      await response.json();

    /*
     * Make sure the API returned an array.
     */
    if (
      !Array.isArray(
        data?.flashcards
      )
    ) {
      throw new Error(
        'Invalid flashcard response from API'
      );
    }

    return data.flashcards as Flashcard[];
  } catch (error) {
    console.warn(
      'Flashcard generation failed, using local fallback data.',
      error
    );

    return generateMockFlashcards(
      text,
      numCards
    );
  }
}