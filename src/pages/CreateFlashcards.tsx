import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GeneratorForm } from '@/components/generator/GeneratorForm';
import { Flashcard } from '@/types/flashcard';
import { Deck } from '@/types/deck';
import { saveDeck } from '@/services/storage';
import { ArrowLeft, Sparkles, BookOpen, Loader2 } from 'lucide-react';

const CreateFlashcards: React.FC = () => {
  const navigate = useNavigate();
  const [deckName, setDeckName] = useState('');
  const [deckDescription, setDeckDescription] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const handleGenerate = async (flashcards: Flashcard[]) => {
    if (flashcards.length === 0) return;

    if (!deckName.trim()) {
      setDeckName('Untitled Deck');
    }

    const deckColors: NonNullable<Deck['color']>[] = ['blue', 'green', 'purple', 'orange', 'teal', 'red'];

    const newDeck: Omit<Deck, 'id'> = {
      name: deckName.trim() || 'Untitled Deck',
      description: deckDescription.trim() || undefined,
      flashcards: flashcards.map((card) => ({
        ...card,
        id: `card_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      })),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      color: deckColors[Math.floor(Math.random() * deckColors.length)],
    };

    setIsSaving(true);
    try {
      const savedDeck = await saveDeck(newDeck);
      navigate(`/decks/${savedDeck.id}`);
    } catch (error) {
      console.error('Error saving deck:', error);
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 transition-colors duration-300">
      <div className="container mx-auto px-4 sm:px-6 py-6 sm:py-8 max-w-4xl animate-fadeIn">
        {/* Header with enhanced styling */}
        <div className="flex items-start sm:items-center gap-3 sm:gap-4 mb-6 sm:mb-8 group">
          <button
            onClick={() => navigate(-1)}
            className="shrink-0 p-2 sm:p-2.5 bg-white/80 dark:bg-slate-800/80 backdrop-blur-sm hover:bg-white dark:hover:bg-slate-800 hover:shadow-lg rounded-xl transition-all duration-300 hover:scale-105 hover:rotate-[-2deg] border border-slate-200/50 dark:border-slate-700/50 shadow-sm"
            aria-label="Go back"
          >
            <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5 text-slate-700 dark:text-slate-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-300" />
          </button>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-slate-900 via-slate-800 to-blue-600 dark:from-white dark:via-slate-100 dark:to-blue-400 bg-clip-text text-transparent animate-slideInRight">
                Create Flashcards
              </h1>
              <div className="relative shrink-0">
                <Sparkles className="w-5 h-5 sm:w-6 sm:h-6 text-yellow-500 dark:text-yellow-400 animate-pulse-slow" />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-blue-500 rounded-full animate-ping" />
              </div>
            </div>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mt-1 flex items-center gap-2 animate-slideInRight animation-delay-100">
              <BookOpen className="w-4 h-4 text-blue-500 dark:text-blue-400 shrink-0" />
              <span className="truncate sm:whitespace-normal">Paste your study material and let AI do the rest</span>
            </p>
          </div>
        </div>

        {/* Deck Info with glassmorphism */}
        <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-black/20 p-4 sm:p-6 mb-6 border border-white/50 dark:border-slate-800/50 hover:shadow-2xl hover:shadow-blue-200/30 dark:hover:shadow-blue-900/20 transition-all duration-500 animate-slideUp">
          <h3 className="font-semibold text-slate-800 dark:text-slate-100 mb-4 flex items-center gap-2">
            <span className="w-1 h-6 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full" />
            Deck Information
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="group/input">
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5 flex items-center gap-1">
                Deck Name
                <span className="text-red-500 dark:text-red-400">*</span>
                <span className="text-xs text-slate-400 dark:text-slate-500 ml-auto transition-all duration-300 group-hover/input:opacity-100 opacity-0">
                  Required
                </span>
              </label>
              <input
                type="text"
                value={deckName}
                onChange={(e) => setDeckName(e.target.value)}
                className="w-full px-4 py-2.5 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm border-2 border-slate-200/50 dark:border-slate-700/50 rounded-xl focus:ring-4 focus:ring-blue-500/20 dark:focus:ring-blue-400/20 focus:border-blue-500 dark:focus:border-blue-400 focus:bg-white dark:focus:bg-slate-800 outline-none transition-all duration-300 hover:border-blue-300/50 dark:hover:border-blue-500/50 placeholder:text-slate-400 dark:placeholder:text-slate-500 text-slate-900 dark:text-slate-100"
                placeholder="Enter deck name"
              />
            </div>
            <div className="group/input">
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                Description
                <span className="text-xs text-slate-400 dark:text-slate-500 ml-2">(Optional)</span>
              </label>
              <input
                type="text"
                value={deckDescription}
                onChange={(e) => setDeckDescription(e.target.value)}
                className="w-full px-4 py-2.5 bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm border-2 border-slate-200/50 dark:border-slate-700/50 rounded-xl focus:ring-4 focus:ring-blue-500/20 dark:focus:ring-blue-400/20 focus:border-blue-500 dark:focus:border-blue-400 focus:bg-white dark:focus:bg-slate-800 outline-none transition-all duration-300 hover:border-blue-300/50 dark:hover:border-blue-500/50 placeholder:text-slate-400 dark:placeholder:text-slate-500 text-slate-900 dark:text-slate-100"
                placeholder="Add a description"
              />
            </div>
          </div>
        </div>

        {/* Generator with enhanced wrapper */}
        <div className="animate-slideUp animation-delay-200">
          <GeneratorForm onGenerate={handleGenerate} />
        </div>

        {/* Enhanced Loading Overlay */}
        {isSaving && (
          <div className="fixed inset-0 bg-black/40 dark:bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeIn px-4">
            <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-md rounded-2xl p-6 sm:p-8 text-center max-w-sm w-full shadow-2xl border border-white/50 dark:border-slate-800/50 animate-scaleIn">
              <div className="relative w-14 h-14 sm:w-16 sm:h-16 mx-auto mb-4">
                <div className="absolute inset-0 rounded-full border-4 border-blue-100/50 dark:border-blue-900/30" />
                <div className="absolute inset-0 rounded-full border-4 border-t-blue-600 dark:border-t-blue-400 border-r-purple-500 dark:border-r-purple-400 border-b-transparent border-l-transparent animate-spin-slow" />
                <div className="absolute inset-2 rounded-full border-4 border-t-transparent border-r-transparent border-b-blue-400 dark:border-b-blue-300 border-l-pink-400 dark:border-l-pink-300 animate-spin-reverse-slow" />
                <Loader2 className="absolute inset-0 m-auto w-7 h-7 sm:w-8 sm:h-8 text-blue-600 dark:text-blue-400 animate-pulse-slow" />
              </div>
              <p className="text-slate-800 dark:text-slate-100 font-semibold text-base sm:text-lg">Saving Your Deck</p>
              <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">This will just take a moment...</p>
              <div className="mt-4 w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full animate-shimmer" />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CreateFlashcards;