
const GROQ_API_KEY = process.env.GROQ_API_KEY; 

const GROQ_URL =
  "https://api.groq.com/openai/v1/chat/completions";

type Flashcard = {
  front: string;
  back: string;
};

function normalizeText(value: unknown): string {
  return typeof value === "string"
    ? value.replace(/\s+/g, " ").trim()
    : "";
}

function uniqueCards(
  cards: Flashcard[],
  count: number,
): Flashcard[] {
  const seenQuestions = new Set<string>();
  const seenAnswers = new Set<string>();
  const result: Flashcard[] = [];

  for (const card of cards) {
    const front = normalizeText(card.front);
    const back = normalizeText(card.back);

    if (!front || !back) {
      continue;
    }

    const questionKey = front.toLowerCase();
    const answerKey = back.toLowerCase();

    // Prevent duplicate questions.
    if (seenQuestions.has(questionKey)) {
      continue;
    }

    // Prevent duplicate answers.
    if (seenAnswers.has(answerKey)) {
      continue;
    }

    // Prevent identical question and answer.
    if (questionKey === answerKey) {
      continue;
    }

    seenQuestions.add(questionKey);
    seenAnswers.add(answerKey);

    result.push({
      front,
      back,
    });

    if (result.length >= count) {
      break;
    }
  }

  return result;
}

function buildFallbackFlashcards(
  text: string,
  count: number,
): Flashcard[] {
  const cleanText = text
    .replace(/\s+/g, " ")
    .trim();

  const sentences = cleanText
    .split(/(?<=[.!?])\s+|\n+/)
    .map((sentence) =>
      sentence.replace(/\s+/g, " ").trim(),
    )
    .filter(
      (sentence) => sentence.length > 20,
    );

  const usableSentences =
    sentences.length > 0
      ? sentences
      : [
          cleanText ||
            "This material covers the main concept of the lesson.",
        ];

  const stopWords = new Set([
    "the",
    "a",
    "an",
    "and",
    "or",
    "but",
    "if",
    "then",
    "when",
    "while",
    "that",
    "this",
    "these",
    "those",
    "with",
    "without",
    "from",
    "into",
    "onto",
    "for",
    "of",
    "to",
    "in",
    "on",
    "at",
    "by",
    "is",
    "are",
    "was",
    "were",
    "be",
    "been",
    "being",
    "as",
    "it",
    "its",
    "their",
    "them",
    "they",
    "what",
    "why",
    "how",
    "which",
    "who",
    "where",
    "about",
    "through",
    "after",
    "before",
  ]);

  const topics: string[] = [];

  usableSentences.forEach((sentence) => {
    sentence
      .split(/\s+/)
      .map((word) =>
        word
          .replace(/[^a-zA-Z]/g, "")
          .toLowerCase(),
      )
      .filter(
        (word) =>
          word.length > 3 &&
          !stopWords.has(word),
      )
      .forEach((word) => {
        if (!topics.includes(word)) {
          topics.push(word);
        }
      });
  });

  const targetCount = Math.max(
    1,
    Math.min(Number(count) || 5, 20),
  );

  const cards: Flashcard[] = [];

  /*
   * Use different sentences as answers first.
   * This prevents the fallback generator from
   * intentionally returning the same answer.
   */
  const shuffledSentences = [
    ...usableSentences,
  ];

  for (
    let i = shuffledSentences.length - 1;
    i > 0;
    i -= 1
  ) {
    const j = Math.floor(
      Math.random() * (i + 1),
    );

    [
      shuffledSentences[i],
      shuffledSentences[j],
    ] = [
      shuffledSentences[j],
      shuffledSentences[i],
    ];
  }

  for (
    let i = 0;
    i < targetCount;
    i += 1
  ) {
    const sentence =
      shuffledSentences[
        i % shuffledSentences.length
      ];

    const topic =
      topics[i % Math.max(1, topics.length)] ||
      "the main concept";

    const templates = [
      `What is ${topic}?`,
      `Why is ${topic} important?`,
      `How does ${topic} relate to the topic?`,
      `What does the study material explain about ${topic}?`,
      `What key detail is associated with ${topic}?`,
      `How would you describe ${topic} based on the notes?`,
      `What should a student remember about ${topic}?`,
      `What role does ${topic} play in the material?`,
    ];

    cards.push({
      front:
        templates[
          i % templates.length
        ],

      back: sentence.endsWith(".")
        ? sentence
        : `${sentence}.`,
    });
  }

  return uniqueCards(
    cards,
    targetCount,
  );
}

function fallbackResponse(
  text: string,
  count: number,
  difficulty: string,
  source: string,
) {
  const flashcards =
    buildFallbackFlashcards(
      text,
      count,
    );

  return {
    flashcards,

    metadata: {
      model: "local-fallback",
      generatedAt:
        new Date().toISOString(),
      source,
      difficulty,
      generatedCount:
        flashcards.length,
    },
  };
}

export default async function handler(
  req: any,
  res: any,
) {
  if (req.method !== "POST") {
    return res
      .status(405)
      .json({
        error: "Method not allowed",
      });
  }

  try {
    const {
      text,
      numCards = 5,
      difficulty = "medium",
    } = req.body || {};

    if (
      !text ||
      typeof text !== "string"
    ) {
      return res
        .status(400)
        .json({
          error: "Text is required",
        });
    }

    const cleanText = text.trim();

    if (cleanText.length < 20) {
      return res
        .status(400)
        .json({
          error:
            "Please enter at least 20 characters of study material.",
        });
    }

    const resolvedCount = Math.max(
      1,
      Math.min(
        Number(numCards) || 5,
        20,
      ),
    );

    /*
     * If GROQ_API_KEY is missing,
     * use the fallback generator.
     */
    if (!GROQ_API_KEY) {
      console.warn(
        "GROQ_API_KEY is missing. Using fallback generator.",
      );

      return res
        .status(200)
        .json(
          fallbackResponse(
            cleanText,
            resolvedCount,
            difficulty,
            "missing-api-key",
          ),
        );
    }

    const systemPrompt = `
You are an expert educational flashcard generator.

Your job is to create exactly ${resolvedCount} high-quality study flashcards from the study material provided by the user.

Target difficulty: ${difficulty}

IMPORTANT RULES:

1. Every flashcard must have a UNIQUE question.
2. Every flashcard must have a UNIQUE answer.
3. NEVER give the same answer to multiple questions.
4. Each answer MUST directly answer its own question.
5. The answer for Card 1 must answer Card 1's question.
6. The answer for Card 2 must answer Card 2's question.
7. Do not copy one answer and reuse it for other cards.
8. Do not use the first sentence of the notes as the answer for every card.
9. Cover different concepts, facts, definitions, relationships, causes, effects, processes, or examples from the study material.
10. Avoid duplicate or nearly identical questions.
11. Use ONLY information contained in the study material.
12. Do not invent facts.
13. Answers should be concise but complete.
14. Questions should test useful knowledge and understanding.
15. Every card must focus on a DIFFERENT concept or piece of information.
16. Do not create multiple questions whose answers are essentially the same.
17. Do not paraphrase the same answer for multiple cards.
18. Before returning the cards, compare every answer with all other answers and make sure no answer is duplicated or nearly duplicated.

Before returning the response, check every card:

- Is the question unique?
- Is the answer unique?
- Does the answer directly answer the question?
- Is the answer supported by the study material?
- Does the card test a different concept from the other cards?
- Is this answer different from every other answer?

Return ONLY valid JSON.

Do not use Markdown.
Do not use code fences.
Do not include explanations.

Return exactly this format:

{
  "flashcards": [
    {
      "front": "Question about one specific concept",
      "back": "Answer specifically explaining that concept"
    }
  ]
}
`.trim();

    /*
     * Try Groq multiple times if it returns
     * duplicate or insufficient flashcards.
     */
    const MAX_ATTEMPTS = 3;

    let flashcards: Flashcard[] = [];

    for (
      let attempt = 1;
      attempt <= MAX_ATTEMPTS;
      attempt += 1
    ) {
      try {
        console.log(
          `Generating flashcards. Attempt ${attempt}/${MAX_ATTEMPTS}`,
        );

        const response = await fetch(
          GROQ_URL,
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",

              Authorization: `Bearer ${GROQ_API_KEY}`,
            },

            body: JSON.stringify({
              model:
                "llama-3.3-70b-versatile",

              temperature: 0.5,

              /*
               * Ask Groq to return JSON only.
               */
              response_format: {
                type: "json_object",
              },

              messages: [
                {
                  role: "system",
                  content:
                    systemPrompt,
                },

                {
                  role: "user",
                  content: cleanText,
                },
              ],
            }),
          },
        );

        if (!response.ok) {
          const errorText =
            await response.text();

          console.error(
            "Groq API error:",
            errorText,
          );

          /*
           * Try again instead of immediately
           * using fallback.
           */
          continue;
        }

        const data =
          await response.json();

        const content =
          data?.choices?.[0]?.message
            ?.content;

        if (!content) {
          console.error(
            "Groq returned an empty response.",
          );

          continue;
        }

        let parsed: any;

        try {
          parsed =
            JSON.parse(content);
        } catch {
          console.error(
            "Could not parse Groq JSON response:",
            content,
          );

          continue;
        }

        const rawCards =
          Array.isArray(
            parsed?.flashcards,
          )
            ? parsed.flashcards
            : [];

        const validatedCards =
          rawCards
            .filter(
              (card: any) =>
                card &&
                typeof card.front ===
                  "string" &&
                typeof card.back ===
                  "string",
            )
            .map(
              (card: any) => ({
                front:
                  card.front.trim(),
                back:
                  card.back.trim(),
              }),
            );

        /*
         * Remove duplicate questions
         * and duplicate answers.
         */
        const uniqueGeneratedCards =
          uniqueCards(
            validatedCards,
            resolvedCount,
          );

        console.log(
          `Groq returned ${validatedCards.length} cards, ${uniqueGeneratedCards.length} unique cards.`,
        );

        /*
         * Only accept the response when
         * we have the requested number of
         * unique cards.
         */
        if (
          uniqueGeneratedCards.length >=
          resolvedCount
        ) {
          flashcards =
            uniqueGeneratedCards.slice(
              0,
              resolvedCount,
            );

          break;
        }

        console.warn(
          `Groq generated only ${uniqueGeneratedCards.length} unique cards. Expected ${resolvedCount}. Retrying...`,
        );
      } catch (error) {
        console.error(
          `Groq request failed on attempt ${attempt}:`,
          error,
        );
      }
    }

    /*
     * If Groq could not generate enough
     * unique cards after all attempts,
     * use the fallback generator.
     */
    if (
      flashcards.length <
      resolvedCount
    ) {
      console.warn(
        "Groq could not generate enough unique flashcards. Using fallback generator.",
      );

      return res
        .status(200)
        .json(
          fallbackResponse(
            cleanText,
            resolvedCount,
            difficulty,
            "groq-insufficient-unique-cards",
          ),
        );
    }

    /*
     * Return successful Groq response.
     */
    return res
      .status(200)
      .json({
        flashcards,

        metadata: {
          model:
            "llama-3.3-70b-versatile",

          generatedAt:
            new Date().toISOString(),

          source: "groq",

          difficulty,

          generatedCount:
            flashcards.length,
        },
      });
  } catch (error) {
    console.error(
      "Error generating flashcards:",
      error,
    );

    return res
      .status(500)
      .json({
        error:
          "Unable to generate flashcards. Please try again.",
      });
  }
}



