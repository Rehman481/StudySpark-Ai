import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  Layers,
  Sparkles,
  TrendingUp,
  Calendar,
  Zap,
  Award,
  ChevronRight,
} from 'lucide-react';
import { StatCard } from '@/components/dashboard/StatCard';
import { ProgressChart } from '@/components/dashboard/ProgressChart';
import { RecentDecks } from '@/components/dashboard/RecentDecks';
import { Button } from '@/components/common/Button';
import { Deck } from '@/types/deck';
import { getDecks } from '@/services/storage';
import {
  getTotalCardsStudied,
  getWeeklyProgress,
  getStudyStreak,
  getDeckStudyCounts,
} from '@/utils/studyTracker';

type DayProgress = { date: string; cardsStudied: number };

const Dashboard: React.FC = () => {
  const [decks, setDecks] = useState<Deck[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [cardsStudied, setCardsStudied] = useState(0);
  const [weeklyProgress, setWeeklyProgress] = useState<DayProgress[]>([]);
  const [studyStreak, setStudyStreak] = useState(0);
  const [bestDeck, setBestDeck] = useState<Deck | null>(null);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const allDecks = await getDecks();
        setDecks(allDecks);

        // Pull real study activity from the local tracker
        setCardsStudied(getTotalCardsStudied());
        setWeeklyProgress(getWeeklyProgress());
        setStudyStreak(getStudyStreak());

        const deckStudyCounts = getDeckStudyCounts();
        const mostStudiedDeckId = Object.entries(deckStudyCounts).sort(
          (a, b) => b[1] - a[1]
        )[0]?.[0];

        if (mostStudiedDeckId) {
          const matched = allDecks.find((deck) => deck.id === mostStudiedDeckId);
          setBestDeck(matched || null);
        } else if (allDecks.length > 0) {
          // No study activity yet — fall back to the deck with the most cards
          const largest = [...allDecks].sort(
            (a, b) => (b.flashcards?.length || 0) - (a.flashcards?.length || 0)
          )[0];
          setBestDeck(largest);
        } else {
          setBestDeck(null);
        }
      } catch (error) {
        console.error('Error loading dashboard:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadDashboard();
  }, []);

  const totalCards = decks.reduce((acc, deck) => acc + (deck.flashcards?.length || 0), 0);
  const avgCardsPerDeck = decks.length > 0 ? Math.round(totalCards / decks.length) : 0;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30 transition-colors duration-300 dark:from-slate-950 dark:via-slate-950 dark:to-blue-950/20">
        <div className="container mx-auto px-4 py-6 sm:py-8">
          <div className="animate-pulse space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-3">
                <div className="h-7 w-40 rounded-lg bg-slate-200 dark:bg-slate-800 sm:h-8 sm:w-48" />
                <div className="h-4 w-56 rounded-lg bg-slate-200 dark:bg-slate-800 sm:w-64" />
              </div>

              <div className="h-11 w-full rounded-xl bg-slate-200 dark:bg-slate-800 sm:h-12 sm:w-48" />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-28 rounded-2xl bg-slate-200/80 backdrop-blur-sm dark:bg-slate-800/80 sm:h-32"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const motivationMessage =
    cardsStudied > 50
      ? 'Amazing progress! Keep it up! 🚀'
      : cardsStudied > 20
        ? "You're on the right track! 💪"
        : cardsStudied > 0
          ? 'Nice start — keep the momentum going! 🌱'
          : 'Start studying a deck to see your progress here! ✨';

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30 transition-colors duration-300 dark:from-slate-950 dark:via-slate-950 dark:to-blue-950/20">
      <div className="container mx-auto px-4 py-6 sm:py-8">
        {/* Header */}
        <div className="mb-6 flex flex-col items-start justify-between gap-4 sm:mb-8 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <h1 className="bg-gradient-to-r from-slate-900 via-slate-800 to-blue-600 bg-clip-text text-3xl font-bold text-transparent dark:from-white dark:via-slate-100 dark:to-blue-400 sm:text-4xl">
                Dashboard
              </h1>

              <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800 dark:bg-green-500/10 dark:text-green-300">
                <span className="mr-1.5 h-1.5 w-1.5 animate-ping rounded-full bg-green-500" />
                Live
              </span>
            </div>

            <p className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300 sm:text-base">
              <Zap className="h-4 w-4 text-yellow-500" />
              Welcome back! Here's your study overview.
            </p>
          </div>

          {/* Create Button */}
          <Link to="/create" className="w-full sm:w-auto">
            <Button
              variant="primary"
              className="group relative w-full overflow-hidden shadow-lg shadow-blue-500/25 transition-all duration-300 hover:shadow-blue-500/40 sm:w-auto"
            >
              <span className="absolute inset-0 h-full w-full bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

              <span className="relative flex items-center justify-center">
                <Plus className="mr-2 h-4 w-4 transition-transform duration-300 group-hover:rotate-90" />
                Create New Deck
              </span>
            </Button>
          </Link>
        </div>

        {/* Stats Grid */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:mb-8 sm:grid-cols-3 sm:gap-6">
          <div className="animate-fadeIn" style={{ animationDelay: '100ms' }}>
            <StatCard icon={Layers} label="Total Decks" value={decks.length} color="primary" />
          </div>

          <div className="animate-fadeIn" style={{ animationDelay: '200ms' }}>
            <StatCard icon={Sparkles} label="Total Cards" value={totalCards} color="green" />
          </div>

          <div className="animate-fadeIn" style={{ animationDelay: '300ms' }}>
            <StatCard icon={TrendingUp} label="Cards Studied" value={cardsStudied} color="purple" />
          </div>
        </div>

        {/* Charts and Quick Stats */}
        <div className="mb-6 grid grid-cols-1 gap-4 sm:mb-8 sm:gap-6 lg:grid-cols-3">
          {/* Progress Chart — driven by real study history */}
          <div className="animate-fadeIn lg:col-span-2" style={{ animationDelay: '400ms' }}>
            <ProgressChart data={weeklyProgress} />
          </div>

          {/* Quick Stats */}
          <div className="animate-fadeIn lg:col-span-1" style={{ animationDelay: '500ms' }}>
            <div className="h-full rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-xl shadow-slate-200/50 backdrop-blur-sm transition-all duration-500 hover:shadow-2xl hover:shadow-purple-200/30 dark:border-white/10 dark:bg-slate-900/70 dark:shadow-black/20 dark:hover:shadow-purple-950/20 sm:p-6">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="flex items-center gap-2 text-base font-semibold text-slate-800 dark:text-white sm:text-lg">
                  <Award className="h-5 w-5 text-yellow-500" />
                  Quick Stats
                </h3>

                <span className="flex items-center gap-1 text-xs text-slate-400 dark:text-slate-500">
                  <Calendar className="h-3 w-3" />
                  Today
                </span>
              </div>

              <div className="space-y-3">
                {/* Study Streak */}
                <div className="group cursor-default rounded-xl bg-slate-50/80 p-3 transition-all duration-300 hover:bg-slate-100 hover:shadow-md dark:bg-slate-800/50 dark:hover:bg-slate-800">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300 sm:text-base">
                      <span
                        className={`h-2 w-2 shrink-0 rounded-full ${
                          studyStreak > 0 ? 'animate-pulse bg-green-500' : 'bg-slate-300 dark:bg-slate-600'
                        }`}
                      />
                      Study Streak
                    </span>

                    <span className="text-lg font-bold text-slate-900 dark:text-white">
                      {studyStreak} {studyStreak === 1 ? 'day' : 'days'}
                    </span>
                  </div>
                </div>

                {/* Best Deck */}
                <div className="group cursor-default rounded-xl bg-slate-50/80 p-3 transition-all duration-300 hover:bg-slate-100 hover:shadow-md dark:bg-slate-800/50 dark:hover:bg-slate-800">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300 sm:text-base">
                      <span className="h-2 w-2 shrink-0 rounded-full bg-blue-500" />
                      Best Deck
                    </span>

                    <span className="max-w-[110px] truncate text-sm font-bold text-slate-900 dark:text-white sm:max-w-[120px] sm:text-base">
                      {bestDeck?.name || 'N/A'}
                    </span>
                  </div>
                </div>

                {/* Cards Per Deck */}
                <div className="group cursor-default rounded-xl bg-slate-50/80 p-3 transition-all duration-300 hover:bg-slate-100 hover:shadow-md dark:bg-slate-800/50 dark:hover:bg-slate-800">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300 sm:text-base">
                      <span className="h-2 w-2 shrink-0 rounded-full bg-purple-500" />
                      Cards per Deck
                    </span>

                    <span className="text-lg font-bold text-slate-900 dark:text-white">
                      {avgCardsPerDeck}
                    </span>
                  </div>
                </div>

                {/* Motivational Message */}
                <div className="mt-4 rounded-xl border border-blue-200/70 bg-gradient-to-r from-blue-50 to-purple-50 p-3 transition-all duration-300 hover:shadow-md dark:border-blue-400/10 dark:from-blue-500/10 dark:to-purple-500/10">
                  <p className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
                    <span className="text-lg leading-none">🎯</span>
                    <span>{motivationMessage}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Decks — owns its own card frame + header */}
        <div className="animate-fadeIn" style={{ animationDelay: '600ms' }}>
          <RecentDecks decks={decks} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;