const STORAGE_KEY = 'studyspark_study_log';
const MAX_LOG_AGE_DAYS = 180;

interface StudyEvent {
  timestamp: number;
  deckId: string;
}

function getLog(): StudyEvent[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as StudyEvent[]) : [];
  } catch (error) {
    console.error('Error reading study log:', error);
    return [];
  }
}

function saveLog(log: StudyEvent[]) {
  try {
    const cutoff = Date.now() - MAX_LOG_AGE_DAYS * 24 * 60 * 60 * 1000;
    const trimmed = log.filter((event) => event.timestamp >= cutoff);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
  } catch (error) {
    console.error('Error saving study log:', error);
  }
}

/** Call this once per card review (e.g. inside handleKnow / handleDontKnow). */
export function recordCardReview(deckId: string) {
  const log = getLog();
  log.push({ timestamp: Date.now(), deckId });
  saveLog(log);
}

export function getTotalCardsStudied(): number {
  return getLog().length;
}

/** Returns the last 7 days (oldest first) with how many cards were reviewed each day. */
export function getWeeklyProgress(): { date: string; cardsStudied: number }[] {
  const log = getLog();
  const dayLabels = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const days: { date: string; cardsStudied: number }[] = [];

  for (let i = 6; i >= 0; i--) {
    const dayStart = new Date();
    dayStart.setHours(0, 0, 0, 0);
    dayStart.setDate(dayStart.getDate() - i);

    const dayEnd = new Date(dayStart);
    dayEnd.setDate(dayStart.getDate() + 1);

    const count = log.filter(
      (event) => event.timestamp >= dayStart.getTime() && event.timestamp < dayEnd.getTime()
    ).length;

    days.push({ date: dayLabels[dayStart.getDay()], cardsStudied: count });
  }

  return days;
}

/** Consecutive days (including today, or ending yesterday) with at least one review. */
export function getStudyStreak(): number {
  const log = getLog();
  if (log.length === 0) return 0;

  const studiedDays = new Set(
    log.map((event) => {
      const d = new Date(event.timestamp);
      d.setHours(0, 0, 0, 0);
      return d.getTime();
    })
  );

  const oneDay = 24 * 60 * 60 * 1000;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  let cursor = today.getTime();

  if (!studiedDays.has(cursor)) {
    cursor -= oneDay;
    if (!studiedDays.has(cursor)) return 0;
  }

  let streak = 0;
  while (studiedDays.has(cursor)) {
    streak++;
    cursor -= oneDay;
  }

  return streak;
}

/** Review counts per deck, most-studied first. */
export function getDeckStudyCounts(): Record<string, number> {
  const log = getLog();
  const counts: Record<string, number> = {};
  log.forEach((event) => {
    counts[event.deckId] = (counts[event.deckId] || 0) + 1;
  });
  return counts;
}