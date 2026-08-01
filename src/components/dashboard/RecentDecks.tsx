import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, ChevronRight, BookOpen, Sparkles, TrendingUp, Calendar, ArrowRight } from 'lucide-react';
import { Deck } from '@/types/deck';

interface RecentDecksProps {
  decks: Deck[];
}

export const RecentDecks: React.FC<RecentDecksProps> = ({ decks }) => {
  const getDeckColor = (color?: string) => {
    const colorMap: Record<string, { bg: string; border: string; icon: string; hover: string; gradient: string }> = {
      blue: {
        bg: 'bg-cyan-500/10',
        border: 'border-cyan-400/20',
        icon: 'text-cyan-300',
        hover: 'hover:border-cyan-400/40',
        gradient: 'from-cyan-500 to-blue-600'
      },
      green: {
        bg: 'bg-emerald-500/10',
        border: 'border-emerald-400/20',
        icon: 'text-emerald-300',
        hover: 'hover:border-emerald-400/40',
        gradient: 'from-emerald-500 to-cyan-600'
      },
      purple: {
        bg: 'bg-violet-500/10',
        border: 'border-violet-400/20',
        icon: 'text-violet-300',
        hover: 'hover:border-violet-400/40',
        gradient: 'from-violet-500 to-fuchsia-600'
      },
      orange: {
        bg: 'bg-orange-500/10',
        border: 'border-orange-400/20',
        icon: 'text-orange-300',
        hover: 'hover:border-orange-400/40',
        gradient: 'from-orange-500 to-amber-600'
      },
      teal: {
        bg: 'bg-teal-500/10',
        border: 'border-teal-400/20',
        icon: 'text-teal-300',
        hover: 'hover:border-teal-400/40',
        gradient: 'from-teal-500 to-cyan-600'
      },
      red: {
        bg: 'bg-red-500/10',
        border: 'border-red-400/20',
        icon: 'text-red-300',
        hover: 'hover:border-red-400/40',
        gradient: 'from-red-500 to-pink-600'
      },
    };
    return colorMap[color || 'blue'] || colorMap.blue;
  };

  if (decks.length === 0) {
    return (
      <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60 p-8 shadow-neon backdrop-blur-xl transition-all duration-500 hover:-translate-y-1">
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gradient-to-br from-cyan-500/10 to-violet-500/10 blur-3xl transition-transform duration-700 group-hover:scale-150" />

        <div className="relative py-12 text-center">
          <div className="relative mb-6 inline-block">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border border-cyan-400/25 bg-gradient-to-br from-cyan-500/10 to-violet-500/10 shadow-[0_0_20px_rgba(59,130,246,0.2)]">
              <BookOpen className="h-10 w-10 text-cyan-300" />
            </div>
            <div className="absolute -right-1 -top-1 flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-r from-yellow-400 to-orange-400 shadow-lg animate-pulse">
              <Sparkles className="h-3.5 w-3.5 text-white" />
            </div>
          </div>

          <h3 className="mb-2 text-2xl font-bold text-white">No Decks Yet</h3>
          <p className="mx-auto mb-6 max-w-sm text-slate-300">
            Start your learning journey by creating your first flashcard deck!
          </p>

          <Link
            to="/create"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 px-6 py-3 text-white shadow-glow transition-all duration-300 hover:scale-105"
          >
            <span>Create Your First Deck</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60 p-6 shadow-neon backdrop-blur-xl transition-all duration-500 hover:-translate-y-1">
      <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gradient-to-br from-cyan-500/10 to-violet-500/10 blur-3xl transition-transform duration-700 group-hover:scale-150" />

      <div className="relative">
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-xl border border-cyan-400/20 bg-cyan-500/10 p-2.5">
              <Clock className="h-5 w-5 text-cyan-300" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Recent Decks</h3>
              <p className="text-xs text-slate-400">
                {decks.length} deck{decks.length > 1 ? 's' : ''} available
              </p>
            </div>
          </div>

          <Link
            to="/decks"
            className="group/link flex items-center gap-1 text-sm font-medium text-cyan-300 transition-all duration-300 hover:gap-2"
          >
            View All
            <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover/link:translate-x-1" />
          </Link>
        </div>

        <div className="space-y-2">
          {decks.slice(0, 5).map((deck, index) => {
            const cardCount = deck.flashcards?.length || 0;
            const colors = getDeckColor(deck.color);
            const createdDate = new Date(deck.createdAt);
            const isNew = (Date.now() - createdDate.getTime()) < 7 * 24 * 60 * 60 * 1000;

            return (
              <Link
                key={deck.id}
                to={`/decks/${deck.id}`}
                className={`group/item block rounded-xl border p-4 transition-all duration-300 ${colors.bg} ${colors.border} ${colors.hover} animate-fadeIn hover:scale-[1.01] hover:shadow-[0_0_18px_rgba(96,165,250,0.08)]`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex min-w-0 flex-1 items-center gap-4">
                    <div className="relative flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-slate-950/50 shadow-md transition-all duration-300 group-hover/item:scale-110">
                      <BookOpen className={`h-5 w-5 ${colors.icon}`} />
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
                        <p className="truncate font-semibold text-white transition-colors duration-300 group-hover/item:text-cyan-200">
                          {deck.name}
                        </p>
                        {isNew && (
                          <span className="rounded-full bg-green-500/15 px-2 py-0.5 text-[10px] font-medium text-green-300 animate-pulse">
                            New
                          </span>
                        )}
                      </div>

                      {deck.description && (
                        <p className="mt-0.5 truncate text-sm text-slate-300">{deck.description}</p>
                      )}

                      <div className="mt-1.5 flex items-center gap-4 text-xs text-slate-400">
                        <span className="flex items-center gap-1">
                          <BookOpen className="h-3.5 w-3.5" />
                          {cardCount} card{cardCount !== 1 ? 's' : ''}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" />
                          {createdDate.toLocaleDateString('en-US', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                          })}
                        </span>
                        {cardCount > 0 && (
                          <span className="flex items-center gap-1 text-emerald-300">
                            <TrendingUp className="h-3.5 w-3.5" />
                            {Math.round(cardCount / 10)}% complete
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <ChevronRight className="ml-2 h-5 w-5 flex-shrink-0 text-slate-400 transition-all duration-300 group-hover/item:translate-x-1 group-hover/item:text-cyan-300" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};