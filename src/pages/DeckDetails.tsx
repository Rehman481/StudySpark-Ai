import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Plus, BookOpen, Trash2 } from 'lucide-react';
import { Deck } from '@/types/deck';
import { Flashcard } from '@/types/flashcard';
import { FlashcardList } from '@/components/flashcards/FlashcardList';
import { FlashcardEditor } from '@/components/flashcards/FlashcardEditor';
import { Button } from '@/components/common/Button';
import { Modal } from '@/components/common/Modal';
import { getDeck, updateDeck, deleteDeck } from '@/services/storage';

const DeckDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [deck, setDeck] = useState<Deck | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCard, setEditingCard] = useState<Flashcard | undefined>(undefined);

  useEffect(() => {
    if (id) {
      loadDeck(id);
    }
  }, [id]);

  const loadDeck = async (deckId: string) => {
    try {
      const foundDeck = await getDeck(deckId);
      if (foundDeck) {
        setDeck(foundDeck);
      } else {
        navigate('/decks');
      }
    } catch (error) {
      console.error('Error loading deck:', error);
      navigate('/decks');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSaveCard = async (cardData: Omit<Flashcard, 'id'>) => {
    if (!deck) return;

    const newCard: Flashcard = {
      ...cardData,
      id:
        editingCard?.id ||
        `card_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    };

    const updatedFlashcards = editingCard
      ? deck.flashcards.map((card) =>
          card.id === editingCard.id ? newCard : card
        )
      : [...deck.flashcards, newCard];

    const updatedDeck = {
      ...deck,
      flashcards: updatedFlashcards,
      updatedAt: new Date().toISOString(),
    };

    try {
      await updateDeck(updatedDeck);
      setDeck(updatedDeck);
      setIsModalOpen(false);
      setEditingCard(undefined);
    } catch (error) {
      console.error('Error saving flashcard:', error);
    }
  };

  const handleDeleteCard = async (cardId: string) => {
    if (!deck) return;
    if (!window.confirm('Are you sure you want to delete this flashcard?')) return;

    const updatedFlashcards = deck.flashcards.filter(
      (card) => card.id !== cardId
    );

    const updatedDeck = {
      ...deck,
      flashcards: updatedFlashcards,
      updatedAt: new Date().toISOString(),
    };

    try {
      await updateDeck(updatedDeck);
      setDeck(updatedDeck);
    } catch (error) {
      console.error('Error deleting flashcard:', error);
    }
  };

  const handleDeleteDeck = async () => {
    if (!deck) return;
    if (
      !window.confirm(
        'Are you sure you want to delete this deck and all its flashcards?'
      )
    )
      return;

    try {
      await deleteDeck(deck.id);
      navigate('/decks');
    } catch (error) {
      console.error('Error deleting deck:', error);
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-6 sm:py-8">
        <div className="animate-pulse space-y-6">
          <div className="h-8 w-40 rounded-lg bg-slate-200 dark:bg-slate-800 sm:w-48"></div>

          <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-44 rounded-xl bg-slate-200 dark:bg-slate-800 sm:h-48"
              ></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!deck) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center dark:border-slate-800 dark:bg-slate-900">
          <p className="text-slate-500 dark:text-slate-400">Deck not found.</p>
          <Link
            to="/decks"
            className="mt-3 inline-block text-sm font-medium text-cyan-600 hover:underline dark:text-cyan-400"
          >
            Back to decks
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6 sm:py-8">
      {/* Header */}
      <div className="mb-6 flex flex-col gap-5 sm:mb-8 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
        <div className="flex items-start gap-3 sm:gap-4">
          <button
            onClick={() => navigate('/decks')}
            aria-label="Back to decks"
            className="mt-1 shrink-0 rounded-lg p-2 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>

          <div className="min-w-0">
            <h1 className="break-words text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              {deck.name}
            </h1>

            {deck.description && (
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 sm:text-base">
                {deck.description}
              </p>
            )}

            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 sm:text-sm">
              {deck.flashcards.length} {deck.flashcards.length === 1 ? 'card' : 'cards'} · Created{' '}
              {new Date(deck.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 sm:flex sm:w-auto sm:flex-wrap sm:items-center sm:gap-3">
          <Link to={`/study/${deck.id}`} className="col-span-1">
            <Button variant="primary" className="w-full sm:w-auto">
              <BookOpen className="mr-2 h-4 w-4" />
              Study
            </Button>
          </Link>

          <Button
            variant="secondary"
            className="w-full sm:w-auto"
            onClick={() => {
              setEditingCard(undefined);
              setIsModalOpen(true);
            }}
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Card
          </Button>

          <Button
            variant="danger"
            onClick={handleDeleteDeck}
            aria-label="Delete deck"
            className="col-span-2 w-full sm:w-auto"
          >
            <Trash2 className="mr-2 h-4 w-4 sm:mr-0" />
            <span className="sm:hidden">Delete Deck</span>
          </Button>
        </div>
      </div>

      {/* Flashcard List */}
      {deck.flashcards.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-6 py-16 text-center dark:border-slate-700 dark:bg-slate-900/50">
          <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
            No flashcards yet
          </p>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Add your first card to start studying this deck.
          </p>
          <Button
            variant="secondary"
            className="mt-4"
            onClick={() => {
              setEditingCard(undefined);
              setIsModalOpen(true);
            }}
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Card
          </Button>
        </div>
      ) : (
        <FlashcardList
          flashcards={deck.flashcards}
          onEdit={(card) => {
            setEditingCard(card);
            setIsModalOpen(true);
          }}
          onDelete={handleDeleteCard}
        />
      )}

      {/* Modal for adding/editing flashcards */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingCard(undefined);
        }}
        title={editingCard ? 'Edit Flashcard' : 'Add New Flashcard'}
      >
        <FlashcardEditor
          flashcard={editingCard}
          onSave={handleSaveCard}
          onCancel={() => {
            setIsModalOpen(false);
            setEditingCard(undefined);
          }}
        />
      </Modal>
    </div>
  );
};

export default DeckDetails;