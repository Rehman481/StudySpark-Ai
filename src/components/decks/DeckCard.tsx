import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Trash2, Edit, Clock, Sparkles, TrendingUp, ChevronRight, Play } from 'lucide-react';
import { Deck } from '@/types/deck';
import { Button } from '../common/Button';

interface DeckCardProps {
  deck: Deck;
  onDelete?: (id: string) => void;
  onEdit?: (deck: Deck) => void;
}

type DeckColorStyle = {
  bg: string;
  text: string;
  border: string;
  gradient: string;
  glow: string;
  hoverBorder: string;
  accentLine: string;
};

export const DeckCard: React.FC<DeckCardProps> = ({ deck, onDelete, onEdit }) => {
  const getColorClass = (color: string): DeckColorStyle => {
    const colors: Record<string, DeckColorStyle> = {
      blue: {
        bg: 'bg-blue-50/80 dark:bg-blue-500/10',
        text: 'text-blue-600 dark:text-blue-300',
        border: 'border-blue-200/50 dark:border-blue-400/20',
        gradient: 'from-blue-500 to-blue-600',
        glow: 'shadow-blue-500/10 dark:shadow-blue-500/20',
        hoverBorder: 'hover:border-blue-300/60 dark:hover:border-blue-400/40',
        accentLine: 'via-blue-500',
      },
      green: {
        bg: 'bg-green-50/80 dark:bg-green-500/10',
        text: 'text-green-600 dark:text-green-300',
        border: 'border-green-200/50 dark:border-green-400/20',
        gradient: 'from-green-500 to-green-600',
        glow: 'shadow-green-500/10 dark:shadow-green-500/20',
        hoverBorder: 'hover:border-green-300/60 dark:hover:border-green-400/40',
        accentLine: 'via-green-500',
      },
      purple: {
        bg: 'bg-purple-50/80 dark:bg-purple-500/10',
        text: 'text-purple-600 dark:text-purple-300',
        border: 'border-purple-200/50 dark:border-purple-400/20',
        gradient: 'from-purple-500 to-purple-600',
        glow: 'shadow-purple-500/10 dark:shadow-purple-500/20',
        hoverBorder: 'hover:border-purple-300/60 dark:hover:border-purple-400/40',
        accentLine: 'via-purple-500',
      },
      orange: {
        bg: 'bg-orange-50/80 dark:bg-orange-500/10',
        text: 'text-orange-600 dark:text-orange-300',
        border: 'border-orange-200/50 dark:border-orange-400/20',
        gradient: 'from-orange-500 to-orange-600',
        glow: 'shadow-orange-500/10 dark:shadow-orange-500/20',
        hoverBorder: 'hover:border-orange-300/60 dark:hover:border-orange-400/40',
        accentLine: 'via-orange-500',
      },
      red: {
        bg: 'bg-red-50/80 dark:bg-red-500/10',
        text: 'text-red-600 dark:text-red-300',
        border: 'border-red-200/50 dark:border-red-400/20',
        gradient: 'from-red-500 to-red-600',
        glow: 'shadow-red-500/10 dark:shadow-red-500/20',
        hoverBorder: 'hover:border-red-300/60 dark:hover:border-red-400/40',
        accentLine: 'via-red-500',
      },
      teal: {
        bg: 'bg-teal-50/80 dark:bg-teal-500/10',
        text: 'text-teal-600 dark:text-teal-300',
        border: 'border-teal-200/50 dark:border-teal-400/20',
        gradient: 'from-teal-500 to-teal-600',
        glow: 'shadow-teal-500/10 dark:shadow-teal-500/20',
        hoverBorder: 'hover:border-teal-300/60 dark:hover:border-teal-400/40',
        accentLine: 'via-teal-500',
      },
    };
    return colors[color] || colors.blue;
  };

  const colors = getColorClass(deck.color || 'blue');
  const cardCount = deck.flashcards?.length || 0;
  const createdDate = new Date(deck.createdAt);
  const isNew = Date.now() - createdDate.getTime() < 7 * 24 * 60 * 60 * 1000;
  const daysOld = Math.floor((Date.now() - createdDate.getTime()) / (24 * 60 * 60 * 1000));
  const progress = Math.min(100, Math.round((cardCount / 100) * 100));

  return (
    <div
      className={`
        group relative overflow-hidden animate-fadeIn
        rounded-2xl border p-4 sm:p-6
        border-slate-200/70 bg-white/80 backdrop-blur-sm
        dark:border-white/10 dark:bg-slate-900/60
        shadow-lg shadow-slate-200/50 dark:shadow-black/20
        transition-all duration-500
        hover:shadow-2xl hover:scale-[1.01] sm:hover:scale-[1.02]
        ${colors.glow}
        ${colors.hoverBorder}
      `}
    >
      {/* Decorative background */}
      <div
        className={`
          absolute -right-20 -top-20 h-64 w-64
          bg-gradient-to-br ${colors.gradient}
          opacity-0 group-hover:opacity-[0.06] dark:group-hover:opacity-[0.08]
          rounded-full blur-3xl
          transition-all duration-700
          group-hover:scale-150
        `}
      />

      <div
        className="absolute -bottom-20 -left-20 h-64 w-64
        rounded-full bg-gradient-to-tr from-purple-500/5 to-pink-500/5
        blur-3xl transition-transform duration-700
        group-hover:scale-150"
      />

      {/* New badge */}
      {isNew && (
        <div className="absolute right-3 top-3 z-10 sm:right-4 sm:top-4">
          <span className="relative flex items-center gap-1.5 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 px-2 py-1 text-[10px] font-medium text-white shadow-lg shadow-green-500/25 sm:px-2.5 sm:text-xs">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex h-2 w-2 rounded-full bg-white"></span>
            </span>
            New
          </span>
        </div>
      )}

      <div className="relative">
        {/* Header */}
        <div className="mb-4 flex items-start justify-between gap-2">
          <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4">
            <div
              className={`
                relative h-12 w-12 shrink-0 rounded-xl
                flex items-center justify-center
                transition-all duration-500
                ${colors.bg} ${colors.border}
                border shadow-md
                group-hover:scale-110 group-hover:rotate-[-5deg]
                sm:h-14 sm:w-14
              `}
            >
              <BookOpen className={`h-5 w-5 sm:h-6 sm:w-6 ${colors.text} transition-transform duration-300`} />

              {/* Animated pulse ring */}
              <div
                className={`
                  absolute inset-0 rounded-xl
                  border-2 ${colors.border}
                  opacity-0 group-hover:opacity-100
                  scale-110 group-hover:scale-125
                  transition-all duration-500
                `}
              />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <h3 className="truncate text-base font-bold text-slate-900 transition-colors duration-300 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-300 sm:text-lg">
                  {deck.name}
                </h3>
                {cardCount > 20 && (
                  <Sparkles className="h-4 w-4 shrink-0 animate-pulse-slow text-yellow-500" />
                )}
              </div>

              <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1">
                <p className="text-xs font-medium text-slate-600 dark:text-slate-300 sm:text-sm">
                  {cardCount} card{cardCount !== 1 ? 's' : ''}
                </p>
                <span className="hidden h-1 w-1 rounded-full bg-slate-300 dark:bg-slate-600 sm:inline-block" />
                <p className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
                  <Clock className="h-3.5 w-3.5" />
                  {daysOld === 0 ? 'Today' : daysOld === 1 ? 'Yesterday' : `${daysOld} days ago`}
                </p>
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="ml-1 flex shrink-0 items-center gap-0.5 sm:ml-2 sm:gap-1">
            {onEdit && (
              <button
                onClick={() => onEdit(deck)}
                className="group/btn rounded-xl p-1.5 transition-all duration-300 hover:scale-110 hover:bg-slate-100 dark:hover:bg-slate-800 sm:p-2"
                aria-label="Edit deck"
              >
                <Edit className="h-4 w-4 text-slate-400 transition-colors duration-300 group-hover/btn:text-blue-600 dark:text-slate-500 dark:group-hover/btn:text-blue-300" />
              </button>
            )}
            {onDelete && (
              <button
                type="button"
                aria-label="Delete deck"
                onClick={() => onDelete(deck.id)}
                className="group/btn rounded-xl p-1.5 transition-all duration-300 hover:scale-110 hover:bg-red-50 dark:hover:bg-red-500/10 sm:p-2"
              >
                <Trash2 className="h-4 w-4 text-slate-400 transition-colors duration-300 group-hover/btn:text-red-500 dark:text-slate-500 dark:group-hover/btn:text-red-400" />
              </button>
            )}
          </div>
        </div>

        {/* Description */}
        {deck.description && (
          <div className="mb-4 rounded-xl border border-slate-100/50 bg-slate-50/50 p-3 dark:border-slate-700/50 dark:bg-slate-800/40">
            <p className="line-clamp-2 text-sm text-slate-600 dark:text-slate-300">
              {deck.description}
            </p>
          </div>
        )}

        {/* Progress bar */}
        {cardCount > 0 && (
          <div className="mb-4">
            <div className="mb-1.5 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1">
                <TrendingUp className="h-3.5 w-3.5" />
                Progress
              </span>
              <span className="font-medium text-slate-700 dark:text-slate-200">{progress}%</span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div
                className={`
                  h-full rounded-full
                  bg-gradient-to-r ${colors.gradient}
                  transition-all duration-1000 ease-out
                `}
                style={{
                  width: `${progress}%`,
                  transform: 'scaleX(0)',
                  transformOrigin: 'left',
                  animation: 'progressFill 1s ease-out forwards',
                }}
              />
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="mt-4 flex flex-col gap-3 border-t border-slate-200/50 pt-4 dark:border-slate-700/50 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 dark:text-slate-500">
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {createdDate.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            </span>
            {isNew && (
              <span className="flex items-center gap-1 text-green-600 dark:text-green-400">
                <Sparkles className="h-3.5 w-3.5" />
                Just added
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <Link to={`/decks/${deck.id}`} className="flex-1 sm:flex-none">
              <Button
                variant="outline"
                size="sm"
                className="group/btn w-full transition-all duration-300 hover:scale-105 hover:shadow-md sm:w-auto"
              >
                <span className="flex items-center justify-center gap-1">
                  View
                  <ChevronRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
                </span>
              </Button>
            </Link>
            <Link to={`/study/${deck.id}`} className="flex-1 sm:flex-none">
              <Button
                variant="primary"
                size="sm"
                className="group/btn relative w-full overflow-hidden shadow-md shadow-blue-500/20 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/30 sm:w-auto"
              >
                <span className="absolute inset-0 h-full w-full bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 transition-opacity duration-300 group-hover/btn:opacity-100" />
                <span className="relative flex items-center justify-center gap-1">
                  <Play className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:scale-110" />
                  Study
                </span>
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Animated border bottom */}
      <div
        className={`
          absolute bottom-0 left-0 right-0 h-0.5
          bg-gradient-to-r from-transparent ${colors.accentLine} to-transparent
          opacity-0 group-hover:opacity-100
          transition-opacity duration-500
          origin-left scale-x-0 group-hover:scale-x-100
        `}
      />
    </div>
  );
};