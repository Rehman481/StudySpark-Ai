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

export const DeckCard: React.FC<DeckCardProps> = ({ deck, onDelete, onEdit }) => {
  const getColorClass = (color: string) => {
    const colors: Record<string, { bg: string; text: string; border: string; gradient: string; glow: string }> = {
      blue: {
        bg: 'bg-blue-50/80',
        text: 'text-blue-600',
        border: 'border-blue-200/50',
        gradient: 'from-blue-500 to-blue-600',
        glow: 'shadow-blue-500/20'
      },
      green: {
        bg: 'bg-green-50/80',
        text: 'text-green-600',
        border: 'border-green-200/50',
        gradient: 'from-green-500 to-green-600',
        glow: 'shadow-green-500/20'
      },
      purple: {
        bg: 'bg-purple-50/80',
        text: 'text-purple-600',
        border: 'border-purple-200/50',
        gradient: 'from-purple-500 to-purple-600',
        glow: 'shadow-purple-500/20'
      },
      orange: {
        bg: 'bg-orange-50/80',
        text: 'text-orange-600',
        border: 'border-orange-200/50',
        gradient: 'from-orange-500 to-orange-600',
        glow: 'shadow-orange-500/20'
      },
      red: {
        bg: 'bg-red-50/80',
        text: 'text-red-600',
        border: 'border-red-200/50',
        gradient: 'from-red-500 to-red-600',
        glow: 'shadow-red-500/20'
      },
      teal: {
        bg: 'bg-teal-50/80',
        text: 'text-teal-600',
        border: 'border-teal-200/50',
        gradient: 'from-teal-500 to-teal-600',
        glow: 'shadow-teal-500/20'
      },
    };
    return colors[color] || colors.blue;
  };

  const colors = getColorClass(deck.color || 'blue');
  const cardCount = deck.flashcards?.length || 0;
  const createdDate = new Date(deck.createdAt);
  const isNew = (Date.now() - createdDate.getTime()) < 7 * 24 * 60 * 60 * 1000;
  const daysOld = Math.floor((Date.now() - createdDate.getTime()) / (24 * 60 * 60 * 1000));

  return (
    <div 
      className={`
        group relative overflow-hidden
        bg-white/80 backdrop-blur-sm
        rounded-2xl p-6
        border border-white/50
        shadow-lg shadow-slate-200/50
        transition-all duration-500
        hover:shadow-2xl hover:scale-[1.02]
        ${colors.glow}
        hover:border-${deck.color || 'blue'}-200/50
        animate-fadeIn
      `}
    >
      {/* Decorative background */}
      <div className={`
        absolute -top-20 -right-20 w-64 h-64 
        bg-gradient-to-br ${colors.gradient}
        opacity-0 group-hover:opacity-[0.05]
        rounded-full blur-3xl
        transition-all duration-700
        group-hover:scale-150
      `} />
      
      <div className="absolute -bottom-20 -left-20 w-64 h-64 
        bg-gradient-to-tr from-purple-500/5 to-pink-500/5 
        rounded-full blur-3xl 
        group-hover:scale-150 transition-transform duration-700" 
      />

      {/* New badge */}
      {isNew && (
        <div className="absolute top-4 right-4 z-10">
          <span className="relative flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-full shadow-lg shadow-green-500/25">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
            </span>
            New
          </span>
        </div>
      )}

      <div className="relative">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-4 flex-1 min-w-0">
            <div className={`
              relative w-14 h-14 rounded-xl
              flex items-center justify-center
              transition-all duration-500
              ${colors.bg} ${colors.border}
              border shadow-md
              group-hover:scale-110 group-hover:rotate-[-5deg]
            `}>
              <BookOpen className={`w-6 h-6 ${colors.text} transition-transform duration-300`} />
              
              {/* Animated pulse ring */}
              <div className={`
                absolute inset-0 rounded-xl
                border-2 ${colors.border}
                opacity-0 group-hover:opacity-100
                scale-110 group-hover:scale-125
                transition-all duration-500
              `} />
            </div>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold text-slate-900 truncate group-hover:text-blue-600 transition-colors duration-300">
                  {deck.name}
                </h3>
                {cardCount > 20 && (
                  <Sparkles className="w-4 h-4 text-yellow-500 animate-pulse-slow" />
                )}
              </div>
              
              <div className="flex items-center gap-3 mt-0.5">
                <p className="text-sm font-medium text-slate-600">
                  {cardCount} card{cardCount !== 1 ? 's' : ''}
                </p>
                <span className="w-1 h-1 rounded-full bg-slate-300" />
                <p className="text-sm text-slate-500 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {daysOld === 0 ? 'Today' : daysOld === 1 ? 'Yesterday' : `${daysOld} days ago`}
                </p>
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-1 ml-2">
            {onEdit && (
              <button
                onClick={() => onEdit(deck)}
                className="p-2 hover:bg-slate-100 rounded-xl transition-all duration-300 hover:scale-110 group/btn"
                aria-label="Edit deck"
              >
                <Edit className="w-4 h-4 text-slate-400 group-hover/btn:text-blue-600 transition-colors duration-300" />
              </button>
            )}
            {onDelete && (
              <button
                type="button"
                aria-label="Delete deck"
                onClick={() => onDelete(deck.id)}
                className="p-2 hover:bg-red-50 rounded-xl transition-all duration-300 hover:scale-110 group/btn"
              >
                <Trash2 className="w-4 h-4 text-slate-400 group-hover/btn:text-red-500 transition-colors duration-300" />
              </button>
            )}
          </div>
        </div>

        {/* Description */}
        {deck.description && (
          <div className="mb-4 p-3 bg-slate-50/50 rounded-xl border border-slate-100/50">
            <p className="text-sm text-slate-600 line-clamp-2">
              {deck.description}
            </p>
          </div>
        )}

        {/* Progress bar */}
        {cardCount > 0 && (
          <div className="mb-4">
            <div className="flex items-center justify-between text-xs text-slate-500 mb-1.5">
              <span className="flex items-center gap-1">
                <TrendingUp className="w-3.5 h-3.5" />
                Progress
              </span>
              <span className="font-medium text-slate-700">
                {Math.min(100, Math.round((cardCount / 100) * 100))}%
              </span>
            </div>
            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div 
                className={`
                  h-full rounded-full
                  bg-gradient-to-r ${colors.gradient}
                  transition-all duration-1000 ease-out
                  group-hover:scale-x-100
                `}
                style={{ 
                  width: `${Math.min(100, Math.round((cardCount / 100) * 100))}%`,
                  transform: 'scaleX(0)',
                  transformOrigin: 'left',
                  animation: 'progressFill 1s ease-out forwards'
                }}
              />
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between mt-4 pt-4 border-t border-slate-200/50">
          <div className="flex items-center gap-3 text-xs text-slate-400">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {createdDate.toLocaleDateString('en-US', { 
                month: 'short', 
                day: 'numeric',
                year: 'numeric'
              })}
            </span>
            {isNew && (
              <span className="flex items-center gap-1 text-green-600">
                <Sparkles className="w-3.5 h-3.5" />
                Just added
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <Link to={`/decks/${deck.id}`}>
              <Button 
                variant="outline" 
                size="sm"
                className="group/btn hover:shadow-md transition-all duration-300 hover:scale-105"
              >
                <span className="flex items-center gap-1">
                  View
                  <ChevronRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform duration-300" />
                </span>
              </Button>
            </Link>
            <Link to={`/study/${deck.id}`}>
              <Button 
                variant="primary" 
                size="sm"
                className="group/btn relative overflow-hidden shadow-md shadow-blue-500/20 hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300 hover:scale-105"
              >
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300" />
                <span className="relative flex items-center gap-1">
                  <Play className="w-3.5 h-3.5 group-hover/btn:scale-110 transition-transform duration-300" />
                  Study
                </span>
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Animated border bottom */}
      <div className={`
        absolute bottom-0 left-0 right-0 h-0.5
        bg-gradient-to-r from-transparent via-${deck.color || 'blue'}-500 to-transparent
        opacity-0 group-hover:opacity-100
        transition-opacity duration-500
        scale-x-0 group-hover:scale-x-100 origin-left
      `} />
    </div>
  );
};