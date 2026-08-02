import React, { useMemo } from 'react';
import { BookOpen, Sparkles, Plus, ArrowRight, Clock, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Deck } from '@/types/deck';
import { DeckCard } from './DeckCard';

interface DeckListProps {
  decks: Deck[];
  onDelete?: (id: string) => void;
  onEdit?: (deck: Deck) => void;
  isLoading?: boolean;
  emptyStateMessage?: string;
  emptyStateAction?: React.ReactNode;
}

export const DeckList: React.FC<DeckListProps> = ({
  decks,
  onDelete,
  onEdit,
  isLoading = false,
  emptyStateMessage = 'No decks found',
  emptyStateAction,
}) => {
  // Calculate statistics
  const stats = useMemo(() => {
    const totalCards = decks.reduce((acc, deck) => acc + (deck.flashcards?.length || 0), 0);
    const averageCards = decks.length > 0 ? Math.round(totalCards / decks.length) : 0;
    const newestDeck =
      decks.length > 0
        ? decks.reduce((a, b) => (new Date(a.createdAt) > new Date(b.createdAt) ? a : b))
        : null;
    return { totalCards, averageCards, newestDeck };
  }, [decks]);

  // Enhanced Loading Skeleton
  if (isLoading) {
    return (
      <div className="space-y-6">
        {/* Stats skeleton */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
          {[1, 2, 3].map((i) => (
            <div
              key={`stat-${i}`}
              className="animate-pulse rounded-xl border border-white/50 bg-white/50 p-4 backdrop-blur-sm dark:border-slate-700/50 dark:bg-slate-800/40"
            >
              <div className="mb-2 h-4 w-20 rounded bg-slate-200 dark:bg-slate-700"></div>
              <div className="h-8 w-12 rounded bg-slate-200 dark:bg-slate-700"></div>
            </div>
          ))}
        </div>

        {/* Cards skeleton */}
        <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="animate-pulse rounded-2xl border border-white/50 bg-white/80 p-6 shadow-lg backdrop-blur-sm dark:border-slate-700/50 dark:bg-slate-800/50"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="mb-4 flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-xl bg-slate-200 dark:bg-slate-700"></div>
                  <div>
                    <div className="mb-1.5 h-5 w-32 rounded bg-slate-200 dark:bg-slate-700"></div>
                    <div className="h-3 w-20 rounded bg-slate-200 dark:bg-slate-700"></div>
                  </div>
                </div>
                <div className="flex gap-1">
                  <div className="h-8 w-8 rounded-lg bg-slate-200 dark:bg-slate-700"></div>
                  <div className="h-8 w-8 rounded-lg bg-slate-200 dark:bg-slate-700"></div>
                </div>
              </div>
              <div className="mb-4 h-12 rounded-lg bg-slate-200 dark:bg-slate-700"></div>
              <div className="flex items-center justify-between border-t border-slate-200/50 pt-4 dark:border-slate-700/50">
                <div className="h-4 w-24 rounded bg-slate-200 dark:bg-slate-700"></div>
                <div className="flex gap-2">
                  <div className="h-8 w-16 rounded-lg bg-slate-200 dark:bg-slate-700"></div>
                  <div className="h-8 w-16 rounded-lg bg-slate-200 dark:bg-slate-700"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Enhanced Empty State
  if (decks.length === 0) {
    return (
      <div className="group relative overflow-hidden rounded-3xl border border-white/50 bg-white/80 p-6 shadow-xl shadow-slate-200/50 backdrop-blur-sm transition-all duration-500 hover:shadow-2xl hover:shadow-blue-200/30 dark:border-slate-700/50 dark:bg-slate-900/60 dark:shadow-black/20 dark:hover:shadow-blue-950/30 sm:p-12">
        {/* Decorative background */}
        <div className="absolute -right-40 -top-40 h-80 w-80 rounded-full bg-gradient-to-br from-blue-500/5 to-purple-500/5 blur-3xl transition-transform duration-700 group-hover:scale-150" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-gradient-to-tr from-purple-500/5 to-pink-500/5 blur-3xl transition-transform duration-700 group-hover:scale-150" />

        <div className="relative mx-auto max-w-lg text-center">
          {/* Animated icon */}
          <div className="relative mb-6 inline-block">
            <div className="mx-auto flex h-20 w-20 rotate-6 transform items-center justify-center rounded-3xl border border-white/50 bg-gradient-to-br from-blue-50 to-purple-50 shadow-lg transition-transform duration-500 group-hover:rotate-0 dark:border-slate-700/50 dark:from-blue-500/10 dark:to-purple-500/10 sm:h-24 sm:w-24">
              <BookOpen className="h-10 w-10 text-blue-600 dark:text-blue-300 sm:h-12 sm:w-12" />
            </div>
            <div className="absolute -right-2 -top-2 flex h-9 w-9 animate-bounce-slow items-center justify-center rounded-full bg-gradient-to-r from-yellow-400 to-orange-400 shadow-lg sm:h-10 sm:w-10">
              <Sparkles className="h-4 w-4 text-white sm:h-5 sm:w-5" />
            </div>
          </div>

          <h3 className="mb-3 text-xl font-bold text-slate-800 dark:text-white sm:text-2xl">
            {emptyStateMessage}
          </h3>
          <p className="mb-8 text-sm text-slate-500 dark:text-slate-400 sm:text-base">
            Start your learning journey by creating your first flashcard deck. It's quick and
            easy!
          </p>

          {emptyStateAction || (
            <Link
              to="/create"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 text-sm text-white transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25 sm:px-8 sm:py-3.5 sm:text-base"
            >
              <Plus className="h-5 w-5 transition-transform duration-300 group-hover:rotate-90" />
              <span>Create Your First Deck</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          )}
        </div>

        {/* Animated border */}
        <div className="absolute bottom-0 left-0 right-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-0 transition-opacity duration-500 group-hover:scale-x-100 group-hover:opacity-100" />
      </div>
    );
  }

  // Enhanced Deck List with Stats
  return (
    <div className="space-y-5 sm:space-y-6">
      {/* Stats Bar */}
      <div className="grid animate-fadeIn grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
        <div className="group rounded-xl border border-white/50 bg-white/80 p-4 shadow-lg backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-xl dark:border-slate-700/50 dark:bg-slate-900/60 dark:shadow-black/10">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Total Decks
              </p>
              <p className="mt-0.5 text-2xl font-bold text-slate-900 dark:text-white">
                {decks.length}
              </p>
            </div>
            <div className="rounded-xl bg-blue-50/80 p-2.5 text-blue-600 transition-transform duration-300 group-hover:scale-110 dark:bg-blue-500/10 dark:text-blue-300">
              <Layers className="h-5 w-5" />
            </div>
          </div>
        </div>

        <div className="group rounded-xl border border-white/50 bg-white/80 p-4 shadow-lg backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-xl dark:border-slate-700/50 dark:bg-slate-900/60 dark:shadow-black/10">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Total Cards
              </p>
              <p className="mt-0.5 text-2xl font-bold text-slate-900 dark:text-white">
                {stats.totalCards}
              </p>
            </div>
            <div className="rounded-xl bg-green-50/80 p-2.5 text-green-600 transition-transform duration-300 group-hover:scale-110 dark:bg-green-500/10 dark:text-green-300">
              <BookOpen className="h-5 w-5" />
            </div>
          </div>
        </div>

        <div className="group rounded-xl border border-white/50 bg-white/80 p-4 shadow-lg backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] hover:shadow-xl dark:border-slate-700/50 dark:bg-slate-900/60 dark:shadow-black/10">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Avg Cards/Deck
              </p>
              <p className="mt-0.5 text-2xl font-bold text-slate-900 dark:text-white">
                {stats.averageCards}
              </p>
            </div>
            <div className="rounded-xl bg-purple-50/80 p-2.5 text-purple-600 transition-transform duration-300 group-hover:scale-110 dark:bg-purple-500/10 dark:text-purple-300">
              <Sparkles className="h-5 w-5" />
            </div>
          </div>
        </div>
      </div>

      {/* Quick stats bar with newest deck info */}
      {stats.newestDeck && (
        <div className="flex animate-fadeIn flex-col gap-2 rounded-xl border border-white/50 bg-white/50 px-4 py-2.5 text-sm text-slate-500 backdrop-blur-sm dark:border-slate-700/50 dark:bg-slate-900/40 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 sm:gap-3">
            <Clock className="h-4 w-4 shrink-0 text-blue-500 dark:text-blue-400" />
            <span className="shrink-0">Newest deck:</span>
            <span className="truncate font-medium text-slate-700 dark:text-slate-200">
              {stats.newestDeck.name}
            </span>
            <span className="shrink-0 text-xs text-slate-400 dark:text-slate-500">
              ({new Date(stats.newestDeck.createdAt).toLocaleDateString()})
            </span>
          </div>
          <div className="flex items-center gap-1 text-xs text-slate-400 dark:text-slate-500">
            <span className="hidden sm:inline">•</span>
            <span>{stats.newestDeck.flashcards?.length || 0} cards</span>
          </div>
        </div>
      )}

      {/* Deck Grid */}
      <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
        {decks.map((deck, index) => (
          <div key={deck.id} className="animate-fadeIn" style={{ animationDelay: `${index * 50}ms` }}>
            <DeckCard deck={deck} onDelete={onDelete} onEdit={onEdit} />
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="flex flex-col gap-1 pt-2 text-sm text-slate-400 dark:text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <span>
          Showing {decks.length} deck{decks.length > 1 ? 's' : ''}
        </span>
        <span className="flex items-center gap-1">
          <Sparkles className="h-3.5 w-3.5" />
          Ready to study!
        </span>
      </div>
    </div>
  );
};