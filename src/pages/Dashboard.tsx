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

const Dashboard: React.FC = () => {
  const [decks, setDecks] = useState<Deck[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadDecks = async () => {
      try {
        const allDecks = await getDecks();
        setDecks(allDecks);
      } catch (error) {
        console.error('Error loading decks:', error);
      } finally {
        setIsLoading(false);
      }
    };

    loadDecks();
  }, []);

  const totalCards = decks.reduce(
    (acc, deck) => acc + (deck.flashcards?.length || 0),
    0
  );

  const cardsStudied = totalCards;

  const progressData = [
    { date: 'Mon', cardsStudied: 5 },
    { date: 'Tue', cardsStudied: 8 },
    { date: 'Wed', cardsStudied: 3 },
    { date: 'Thu', cardsStudied: 12 },
    { date: 'Fri', cardsStudied: 7 },
    { date: 'Sat', cardsStudied: 15 },
    { date: 'Sun', cardsStudied: 10 },
  ];

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30 transition-colors duration-300 dark:from-slate-950 dark:via-slate-950 dark:to-blue-950/20">
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-3">
                <div className="h-8 w-48 rounded-lg bg-slate-200 dark:bg-slate-800" />
                <div className="h-4 w-64 rounded-lg bg-slate-200 dark:bg-slate-800" />
              </div>

              <div className="h-12 w-48 rounded-xl bg-slate-200 dark:bg-slate-800" />
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="h-32 rounded-2xl bg-slate-200/80 backdrop-blur-sm dark:bg-slate-800/80"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30 transition-colors duration-300 dark:from-slate-950 dark:via-slate-950 dark:to-blue-950/20">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <div className="flex items-center gap-3">
              <h1 className="bg-gradient-to-r from-slate-900 via-slate-800 to-blue-600 bg-clip-text text-4xl font-bold text-transparent dark:from-white dark:via-slate-100 dark:to-blue-400">
                Dashboard
              </h1>

              <div className="relative">
                <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800 dark:bg-green-500/10 dark:text-green-300">
                  <span className="mr-1.5 h-1.5 w-1.5 animate-ping rounded-full bg-green-500" />
                  Live
                </span>
              </div>
            </div>

            <p className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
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
        <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div
            className="animate-fadeIn"
            style={{ animationDelay: '100ms' }}
          >
            <StatCard
              icon={Layers}
              label="Total Decks"
              value={decks.length}
              color="primary"
            />
          </div>

          <div
            className="animate-fadeIn"
            style={{ animationDelay: '200ms' }}
          >
            <StatCard
              icon={Sparkles}
              label="Total Cards"
              value={totalCards}
              color="green"
            />
          </div>

          <div
            className="animate-fadeIn"
            style={{ animationDelay: '300ms' }}
          >
            <StatCard
              icon={TrendingUp}
              label="Cards Studied"
              value={cardsStudied}
              color="purple"
            />
          </div>
        </div>

        {/* Charts and Quick Stats */}
        <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Progress Chart */}
          <div
            className="animate-fadeIn lg:col-span-2"
            style={{ animationDelay: '400ms' }}
          >
            <div className="rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-xl shadow-slate-200/50 backdrop-blur-sm transition-all duration-500 hover:shadow-2xl hover:shadow-blue-200/30 dark:border-white/10 dark:bg-slate-900/70 dark:shadow-black/20 dark:hover:shadow-blue-950/20">
              <ProgressChart data={progressData} />
            </div>
          </div>

          {/* Quick Stats */}
          <div
            className="animate-fadeIn lg:col-span-1"
            style={{ animationDelay: '500ms' }}
          >
            <div className="h-full rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-xl shadow-slate-200/50 backdrop-blur-sm transition-all duration-500 hover:shadow-2xl hover:shadow-purple-200/30 dark:border-white/10 dark:bg-slate-900/70 dark:shadow-black/20 dark:hover:shadow-purple-950/20">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="flex items-center gap-2 text-lg font-semibold text-slate-800 dark:text-white">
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
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                      <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
                      Study Streak
                    </span>

                    <span className="text-lg font-bold text-slate-900 dark:text-white">
                      7 days
                    </span>
                  </div>
                </div>

                {/* Best Deck */}
                <div className="group cursor-default rounded-xl bg-slate-50/80 p-3 transition-all duration-300 hover:bg-slate-100 hover:shadow-md dark:bg-slate-800/50 dark:hover:bg-slate-800">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                      <span className="h-2 w-2 rounded-full bg-blue-500" />
                      Best Deck
                    </span>

                    <span className="max-w-[120px] truncate font-bold text-slate-900 dark:text-white">
                      {decks[0]?.name || 'N/A'}
                    </span>
                  </div>
                </div>

                {/* Cards Per Deck */}
                <div className="group cursor-default rounded-xl bg-slate-50/80 p-3 transition-all duration-300 hover:bg-slate-100 hover:shadow-md dark:bg-slate-800/50 dark:hover:bg-slate-800">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                      <span className="h-2 w-2 rounded-full bg-purple-500" />
                      Cards per Deck
                    </span>

                    <span className="text-lg font-bold text-slate-900 dark:text-white">
                      {decks.length > 0
                        ? Math.round(totalCards / decks.length)
                        : 0}
                    </span>
                  </div>
                </div>

                {/* Motivational Message */}
                <div className="mt-4 rounded-xl border border-blue-200/70 bg-gradient-to-r from-blue-50 to-purple-50 p-3 transition-all duration-300 hover:shadow-md dark:border-blue-400/10 dark:from-blue-500/10 dark:to-purple-500/10">
                  <p className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                    <span className="text-lg">🎯</span>

                    {totalCards > 50 ? (
                      <span>Amazing progress! Keep it up! 🚀</span>
                    ) : totalCards > 20 ? (
                      <span>You're on the right track! 💪</span>
                    ) : (
                      <span>Start creating your first deck! ✨</span>
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Decks */}
        <div
          className="animate-fadeIn"
          style={{ animationDelay: '600ms' }}
        >
          <div className="rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-xl shadow-slate-200/50 backdrop-blur-sm transition-all duration-500 hover:shadow-2xl hover:shadow-blue-200/30 dark:border-white/10 dark:bg-slate-900/70 dark:shadow-black/20 dark:hover:shadow-blue-950/20">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-xl font-semibold text-slate-800 dark:text-white">
                <Layers className="h-5 w-5 text-blue-500" />
                Recent Decks

                <span className="ml-2 text-sm font-normal text-slate-400 dark:text-slate-500">
                  ({decks.length} total)
                </span>
              </h2>

              <Link
                to="/decks"
                className="group flex items-center gap-1 text-sm font-medium text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300"
              >
                View all

                <ChevronRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>

            <RecentDecks decks={decks} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;