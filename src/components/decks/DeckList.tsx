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
  emptyStateMessage = "No decks found",
  emptyStateAction,
}) => {
  // Calculate statistics
  const stats = useMemo(() => {
    const totalCards = decks.reduce((acc, deck) => acc + (deck.flashcards?.length || 0), 0);
    const averageCards = decks.length > 0 ? Math.round(totalCards / decks.length) : 0;
    const newestDeck = decks.length > 0 ? decks.reduce((a, b) => 
      new Date(a.createdAt) > new Date(b.createdAt) ? a : b
    ) : null;
    return { totalCards, averageCards, newestDeck };
  }, [decks]);

  // Enhanced Loading Skeleton
  if (isLoading) {
    return (
      <div className="space-y-6">
        {/* Stats skeleton */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div key={`stat-${i}`} className="bg-white/50 backdrop-blur-sm rounded-xl p-4 border border-white/50 animate-pulse">
              <div className="h-4 bg-slate-200 rounded w-20 mb-2"></div>
              <div className="h-8 bg-slate-200 rounded w-12"></div>
            </div>
          ))}
        </div>
        
        {/* Cards skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div 
              key={i} 
              className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-white/50 shadow-lg animate-pulse"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-slate-200 rounded-xl"></div>
                  <div>
                    <div className="h-5 bg-slate-200 rounded w-32 mb-1.5"></div>
                    <div className="h-3 bg-slate-200 rounded w-20"></div>
                  </div>
                </div>
                <div className="flex gap-1">
                  <div className="w-8 h-8 bg-slate-200 rounded-lg"></div>
                  <div className="w-8 h-8 bg-slate-200 rounded-lg"></div>
                </div>
              </div>
              <div className="h-12 bg-slate-200 rounded-lg mb-4"></div>
              <div className="flex items-center justify-between pt-4 border-t border-slate-200/50">
                <div className="h-4 bg-slate-200 rounded w-24"></div>
                <div className="flex gap-2">
                  <div className="h-8 bg-slate-200 rounded-lg w-16"></div>
                  <div className="h-8 bg-slate-200 rounded-lg w-16"></div>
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
      <div className="group relative overflow-hidden bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl shadow-slate-200/50 p-12 border border-white/50 hover:shadow-2xl hover:shadow-blue-200/30 transition-all duration-500">
        {/* Decorative background */}
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-purple-500/5 to-pink-500/5 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
        
        <div className="relative text-center max-w-lg mx-auto">
          {/* Animated icon */}
          <div className="relative inline-block mb-6">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl flex items-center justify-center mx-auto border border-white/50 shadow-lg transform rotate-6 group-hover:rotate-0 transition-transform duration-500">
              <BookOpen className="w-12 h-12 text-blue-600" />
            </div>
            <div className="absolute -top-2 -right-2 w-10 h-10 bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full flex items-center justify-center shadow-lg animate-bounce-slow">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
          </div>
          
          <h3 className="text-2xl font-bold text-slate-800 mb-3">
            {emptyStateMessage}
          </h3>
          <p className="text-slate-500 mb-8">
            Start your learning journey by creating your first flashcard deck. 
            It's quick and easy!
          </p>
          
          {emptyStateAction || (
            <Link 
              to="/create" 
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 hover:scale-105 group"
            >
              <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
              <span>Create Your First Deck</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          )}
        </div>

        {/* Animated border */}
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 scale-x-0 group-hover:scale-x-100 origin-left" />
      </div>
    );
  }

  // Enhanced Deck List with Stats
  return (
    <div className="space-y-6">
      {/* Stats Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 animate-fadeIn">
        <div className="group bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-white/50 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Total Decks</p>
              <p className="text-2xl font-bold text-slate-900 mt-0.5">{decks.length}</p>
            </div>
            <div className="p-2.5 bg-blue-50/80 rounded-xl text-blue-600 group-hover:scale-110 transition-transform duration-300">
              <Layers className="w-5 h-5" />
            </div>
          </div>
        </div>
        
        <div className="group bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-white/50 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Total Cards</p>
              <p className="text-2xl font-bold text-slate-900 mt-0.5">{stats.totalCards}</p>
            </div>
            <div className="p-2.5 bg-green-50/80 rounded-xl text-green-600 group-hover:scale-110 transition-transform duration-300">
              <BookOpen className="w-5 h-5" />
            </div>
          </div>
        </div>
        
        <div className="group bg-white/80 backdrop-blur-sm rounded-xl p-4 border border-white/50 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">Avg Cards/Deck</p>
              <p className="text-2xl font-bold text-slate-900 mt-0.5">{stats.averageCards}</p>
            </div>
            <div className="p-2.5 bg-purple-50/80 rounded-xl text-purple-600 group-hover:scale-110 transition-transform duration-300">
              <Sparkles className="w-5 h-5" />
            </div>
          </div>
        </div>
      </div>

      {/* Quick stats bar with newest deck info */}
      {stats.newestDeck && (
        <div className="flex items-center justify-between px-4 py-2.5 bg-white/50 backdrop-blur-sm rounded-xl border border-white/50 text-sm text-slate-500 animate-fadeIn">
          <div className="flex items-center gap-3">
            <Clock className="w-4 h-4 text-blue-500" />
            <span>Newest deck:</span>
            <span className="font-medium text-slate-700">{stats.newestDeck.name}</span>
            <span className="text-xs text-slate-400">
              ({new Date(stats.newestDeck.createdAt).toLocaleDateString()})
            </span>
          </div>
          <div className="flex items-center gap-1 text-xs text-slate-400">
            <span>•</span>
            <span>{stats.newestDeck.flashcards?.length || 0} cards</span>
          </div>
        </div>
      )}

      {/* Deck Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {decks.map((deck, index) => (
          <div 
            key={deck.id}
            className="animate-fadeIn"
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <DeckCard
              deck={deck}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between text-sm text-slate-400 pt-2">
        <span>Showing {decks.length} deck{decks.length > 1 ? 's' : ''}</span>
        <span className="flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5" />
          Ready to study!
        </span>
      </div>
    </div>
  );
};