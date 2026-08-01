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
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse space-y-6">
          <div className="h-8 w-48 rounded bg-slate-200 dark:bg-slate-800"></div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-48 rounded-xl bg-slate-200 dark:bg-slate-800"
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
        <p className="text-slate-500 dark:text-slate-400">
          Deck not found.
        </p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8 flex flex-col items-start justify-between gap-6 sm:flex-row">
        <div className="flex items-start gap-4">
          <button
            onClick={() => navigate('/decks')}
            className="mt-1 rounded-lg p-2 text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>

          <div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
              {deck.name}
            </h1>

            {deck.description && (
              <p className="mt-1 text-slate-600 dark:text-slate-300">
                {deck.description}
              </p>
            )}

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              {deck.flashcards.length} cards · Created{' '}
              {new Date(deck.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>

        <div className="flex w-full flex-wrap items-center gap-3 sm:w-auto">
          <Link to={`/study/${deck.id}`}>
            <Button variant="primary">
              <BookOpen className="mr-2 h-4 w-4" />
              Study
            </Button>
          </Link>

          <Button
            variant="secondary"
            onClick={() => {
              setEditingCard(undefined);
              setIsModalOpen(true);
            }}
          >
            <Plus className="mr-2 h-4 w-4" />
            Add Card
          </Button>

          <Button variant="danger" onClick={handleDeleteDeck}>
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Flashcard List */}
      <FlashcardList
        flashcards={deck.flashcards}
        onEdit={(card) => {
          setEditingCard(card);
          setIsModalOpen(true);
        }}
        onDelete={handleDeleteCard}
      />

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