import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, ChevronRight, BookOpen, Sparkles, TrendingUp, Calendar, ArrowRight } from 'lucide-react';
import { Deck } from '@/types/deck';

interface RecentDecksProps {
  decks: Deck[];
}

type DeckColorStyle = {
  bg: string;
  border: string;
  icon: string;
  hover: string;
  gradient: string;
};

export const RecentDecks: React.FC<RecentDecksProps> = ({ decks }) => {
  const getDeckColor = (color?: string): DeckColorStyle => {
    const colorMap: Record<string, DeckColorStyle> = {
      blue: {
        bg: 'bg-cyan-500/10',
        border: 'border-cyan-400/20',
        icon: 'text-cyan-600 dark:text-cyan-300',
        hover: 'hover:border-cyan-400/40',
        gradient: 'from-cyan-500 to-blue-600',
      },
      green: {
        bg: 'bg-emerald-500/10',
        border: 'border-emerald-400/20',
        icon: 'text-emerald-600 dark:text-emerald-300',
        hover: 'hover:border-emerald-400/40',
        gradient: 'from-emerald-500 to-cyan-600',
      },
      purple: {
        bg: 'bg-violet-500/10',
        border: 'border-violet-400/20',
        icon: 'text-violet-600 dark:text-violet-300',
        hover: 'hover:border-violet-400/40',
        gradient: 'from-violet-500 to-fuchsia-600',
      },
      orange: {
        bg: 'bg-orange-500/10',
        border: 'border-orange-400/20',
        icon: 'text-orange-600 dark:text-orange-300',
        hover: 'hover:border-orange-400/40',
        gradient: 'from-orange-500 to-amber-600',
      },
      teal: {
        bg: 'bg-teal-500/10',
        border: 'border-teal-400/20',
        icon: 'text-teal-600 dark:text-teal-300',
        hover: 'hover:border-teal-400/40',
        gradient: 'from-teal-500 to-cyan-600',
      },
      red: {
        bg: 'bg-red-500/10',
        border: 'border-red-400/20',
        icon: 'text-red-600 dark:text-red-300',
        hover: 'hover:border-red-400/40',
        gradient: 'from-red-500 to-pink-600',
      },
    };
    return colorMap[color || 'blue'] || colorMap.blue;
  };

  if (decks.length === 0) {
    return (
      <div className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 dark:border-white/10 dark:bg-slate-900/60 dark:shadow-neon sm:p-8">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gradient-to-br from-cyan-500/10 to-violet-500/10 blur-3xl transition-transform duration-700 group-hover:scale-150" />

        <div className="relative py-8 text-center sm:py-12">
          <div className="relative mb-6 inline-block">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-cyan-400/25 bg-gradient-to-br from-cyan-500/10 to-violet-500/10 shadow-[0_0_20px_rgba(59,130,246,0.15)] sm:h-20 sm:w-20">
              <BookOpen className="h-8 w-8 text-cyan-600 dark:text-cyan-300 sm:h-10 sm:w-10" />
            </div>
            <div className="absolute -right-1 -top-1 flex h-6 w-6 animate-pulse items-center justify-center rounded-full bg-gradient-to-r from-yellow-400 to-orange-400 shadow-lg">
              <Sparkles className="h-3.5 w-3.5 text-white" />
            </div>
          </div>

          <h3 className="mb-2 text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
            No Decks Yet
          </h3>
          <p className="mx-auto mb-6 max-w-sm text-sm text-slate-600 dark:text-slate-300 sm:text-base">
            Start your learning journey by creating your first flashcard deck!
          </p>

          <Link
            to="/create"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-5 py-2.5 text-sm text-white shadow-glow transition-all duration-300 hover:scale-105 sm:px-6 sm:py-3 sm:text-base"
          >
            <span>Create Your First Deck</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 dark:border-white/10 dark:bg-slate-900/60 dark:shadow-neon sm:p-6">
      <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gradient-to-br from-cyan-500/10 to-violet-500/10 blur-3xl transition-transform duration-700 group-hover:scale-150" />

      <div className="relative">
        <div className="mb-5 flex items-center justify-between gap-3 sm:mb-6">
          <div className="flex min-w-0 items-center gap-3">
            <div className="shrink-0 rounded-xl border border-cyan-400/20 bg-cyan-500/10 p-2 sm:p-2.5">
              <Clock className="h-4 w-4 text-cyan-600 dark:text-cyan-300 sm:h-5 sm:w-5" />
            </div>
            <div className="min-w-0">
              <h3 className="truncate text-base font-semibold text-slate-900 dark:text-white sm:text-lg">
                Recent Decks
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {decks.length} deck{decks.length > 1 ? 's' : ''} available
              </p>
            </div>
          </div>

          <Link
            to="/decks"
            className="group/link flex shrink-0 items-center gap-1 text-sm font-medium text-cyan-600 transition-all duration-300 hover:gap-2 dark:text-cyan-300"
          >
            <span className="hidden sm:inline">View All</span>
            <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1" />
          </Link>
        </div>

        <div className="space-y-2">
          {decks.slice(0, 5).map((deck, index) => {
            const cardCount = deck.flashcards?.length || 0;
            const colors = getDeckColor(deck.color);
            const createdDate = new Date(deck.createdAt);
            const isNew = Date.now() - createdDate.getTime() < 7 * 24 * 60 * 60 * 1000;

            return (
              <Link
                key={deck.id}
                to={`/decks/${deck.id}`}
                className={`group/item block animate-fadeIn rounded-xl border p-3 transition-all duration-300 sm:p-4 ${colors.bg} ${colors.border} ${colors.hover} hover:scale-[1.01] hover:shadow-[0_0_18px_rgba(96,165,250,0.08)]`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4">
                    <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white shadow-md transition-all duration-300 group-hover/item:scale-110 dark:border-white/10 dark:bg-slate-950/50 sm:h-12 sm:w-12">
                      <BookOpen className={`h-4 w-4 sm:h-5 sm:w-5 ${colors.icon}`} />
                      {isNew && (
                        <div className="absolute -right-1 -top-1">
                          <span className="relative flex h-3 w-3">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
                            <span className="relative inline-flex h-3 w-3 rounded-full bg-green-500"></span>
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <p className="truncate text-sm font-semibold text-slate-900 transition-colors duration-300 group-hover/item:text-cyan-600 dark:text-white dark:group-hover/item:text-cyan-200 sm:text-base">
                          {deck.name}
                        </p>
                        {isNew && (
                          <span className="hidden shrink-0 animate-pulse rounded-full bg-green-500/15 px-2 py-0.5 text-[10px] font-medium text-green-700 dark:text-green-300 sm:inline-block">
                            New
                          </span>
                        )}
                      </div>

                      {deck.description && (
                        <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-300 sm:text-sm">
                          {deck.description}
                        </p>
                      )}

                      <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-500 dark:text-slate-400 sm:gap-x-4 sm:text-xs">
                        <span className="flex items-center gap-1">
                          <BookOpen className="h-3.5 w-3.5" />
                          {cardCount} card{cardCount !== 1 ? 's' : ''}
                        </span>
                        <span className="hidden items-center gap-1 sm:flex">
                          <Calendar className="h-3.5 w-3.5" />
                          {createdDate.toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                          })}
                        </span>
                        {cardCount > 0 && (
                          <span className="flex items-center gap-1 text-emerald-600 dark:text-emerald-300">
                            <TrendingUp className="h-3.5 w-3.5" />
                            {Math.round(cardCount / 10)}% complete
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <ChevronRight className="ml-1 h-5 w-5 flex-shrink-0 text-slate-400 transition-all duration-300 group-hover/item:translate-x-1 group-hover/item:text-cyan-600 dark:text-slate-400 dark:group-hover/item:text-cyan-300" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};