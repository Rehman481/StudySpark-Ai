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
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30">
      <div className="container mx-auto px-4 py-8 max-w-4xl animate-fadeIn">
        {/* Header with enhanced styling */}
        <div className="flex items-center gap-4 mb-8 group">
          <button
            onClick={() => navigate(-1)}
            className="p-2.5 bg-white/80 backdrop-blur-sm hover:bg-white hover:shadow-lg rounded-xl transition-all duration-300 hover:scale-105 hover:rotate-[-2deg] border border-slate-200/50 shadow-sm"
            aria-label="Go back"
          >
            <ArrowLeft className="w-5 h-5 text-slate-700 group-hover:text-blue-600 transition-colors duration-300" />
          </button>
          <div className="flex-1">
            <div className="flex items-center gap-3">
              <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-900 via-slate-800 to-blue-600 bg-clip-text text-transparent animate-slideInRight">
                Create Flashcards
              </h1>
              <div className="relative">
                <Sparkles className="w-6 h-6 text-yellow-500 animate-pulse-slow" />
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-blue-500 rounded-full animate-ping" />
              </div>
            </div>
            <p className="text-slate-600 mt-1 flex items-center gap-2 animate-slideInRight animation-delay-100">
              <BookOpen className="w-4 h-4 text-blue-500" />
              Paste your study material and let AI do the rest
            </p>
          </div>
        </div>

        {/* Deck Info with glassmorphism */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl shadow-slate-200/50 p-6 mb-6 border border-white/50 hover:shadow-2xl hover:shadow-blue-200/30 transition-all duration-500 animate-slideUp">
          <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2">
            <span className="w-1 h-6 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full" />
            Deck Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="group/input">
              <label className="block text-sm font-medium text-slate-700 mb-1.5 flex items-center gap-1">
                Deck Name
                <span className="text-red-500">*</span>
                <span className="text-xs text-slate-400 ml-auto transition-all duration-300 group-hover/input:opacity-100 opacity-0">
                  Required
                </span>
              </label>
              <input
                type="text"
                value={deckName}
                onChange={(e) => setDeckName(e.target.value)}
                className="w-full px-4 py-2.5 bg-white/50 backdrop-blur-sm border-2 border-slate-200/50 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white outline-none transition-all duration-300 hover:border-blue-300/50 placeholder:text-slate-400"
                placeholder="Enter deck name"
              />
            </div>
            <div className="group/input">
              <label className="block text-sm font-medium text-slate-700 mb-1.5">
                Description
                <span className="text-xs text-slate-400 ml-2">(Optional)</span>
              </label>
              <input
                type="text"
                value={deckDescription}
                onChange={(e) => setDeckDescription(e.target.value)}
                className="w-full px-4 py-2.5 bg-white/50 backdrop-blur-sm border-2 border-slate-200/50 rounded-xl focus:ring-4 focus:ring-blue-500/20 focus:border-blue-500 focus:bg-white outline-none transition-all duration-300 hover:border-blue-300/50 placeholder:text-slate-400"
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
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeIn">
            <div className="bg-white/90 backdrop-blur-md rounded-2xl p-8 text-center max-w-sm w-full mx-4 shadow-2xl border border-white/50 animate-scaleIn">
              <div className="relative w-16 h-16 mx-auto mb-4">
                <div className="absolute inset-0 rounded-full border-4 border-blue-100/50" />
                <div className="absolute inset-0 rounded-full border-4 border-t-blue-600 border-r-purple-500 border-b-transparent border-l-transparent animate-spin-slow" />
                <div className="absolute inset-2 rounded-full border-4 border-t-transparent border-r-transparent border-b-blue-400 border-l-pink-400 animate-spin-reverse-slow" />
                <Loader2 className="absolute inset-0 m-auto w-8 h-8 text-blue-600 animate-pulse-slow" />
              </div>
              <p className="text-slate-800 font-semibold text-lg">Saving Your Deck</p>
              <p className="text-slate-500 text-sm mt-1">This will just take a moment...</p>
              <div className="mt-4 w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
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