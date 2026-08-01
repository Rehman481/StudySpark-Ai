import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { DeckList } from '@/components/decks/DeckList';
import { DeckFilters } from '@/components/decks/DeckFilters';
import { Button } from '@/components/common/Button';
import { EmptyState } from '@/components/common/EmptyState';
import { Deck } from '@/types/deck';
import { getDecks, deleteDeck } from '@/services/storage';

const Decks: React.FC = () => {
  const [decks, setDecks] = useState<Deck[]>([]);
  const [filteredDecks, setFilteredDecks] = useState<Deck[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadDecks();
  }, []);

  const loadDecks = async () => {
    try {
      const allDecks = await getDecks();
      setDecks(allDecks);
      setFilteredDecks(allDecks);
    } catch (error) {
      console.error('Error loading decks:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (query: string) => {
    if (!query.trim()) {
      setFilteredDecks(decks);
      return;
    }

    const filtered = decks.filter(
      (deck) =>
        deck.name.toLowerCase().includes(query.toLowerCase()) ||
        (deck.description &&
          deck.description.toLowerCase().includes(query.toLowerCase()))
    );

    setFilteredDecks(filtered);
  };

  const handleSort = (sortBy: string) => {
    const sorted = [...filteredDecks];

    switch (sortBy) {
      case 'newest':
        sorted.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() -
            new Date(a.createdAt).getTime()
        );
        break;

      case 'oldest':
        sorted.sort(
          (a, b) =>
            new Date(a.createdAt).getTime() -
            new Date(b.createdAt).getTime()
        );
        break;

      case 'cards':
        sorted.sort(
          (a, b) =>
            (b.flashcards?.length || 0) -
            (a.flashcards?.length || 0)
        );
        break;

      case 'name':
        sorted.sort((a, b) => a.name.localeCompare(b.name));
        break;
    }

    setFilteredDecks(sorted);
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this deck?')) {
      try {
        await deleteDeck(id);

        setDecks(decks.filter((deck) => deck.id !== id));
        setFilteredDecks(
          filteredDecks.filter((deck) => deck.id !== id)
        );
      } catch (error) {
        console.error('Error deleting deck:', error);
      }
    }
  };

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="animate-pulse space-y-6">
          <div className="h-8 w-48 rounded bg-slate-200 dark:bg-slate-800"></div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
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

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            My Decks
          </h1>

          <p className="text-slate-600 dark:text-slate-300">
            Manage and study your flashcard decks
          </p>
        </div>

        <Link to="/create">
          <Button variant="primary">
            <Plus className="mr-2 h-4 w-4" />
            Create New Deck
          </Button>
        </Link>
      </div>

      <div className="mb-8">
        <DeckFilters
          onSearch={handleSearch}
          onSort={handleSort}
        />
      </div>

      {/* Deck List */}
      {filteredDecks.length === 0 ? (
        <EmptyState
          title="No decks found"
          description={
            decks.length === 0
              ? 'Get started by creating your first flashcard deck!'
              : 'Try adjusting your search or filters.'
          }
          actionLabel={
            decks.length === 0 ? 'Create Deck' : undefined
          }
          onAction={
            decks.length === 0
              ? () => {
                  window.location.href = '/create';
                }
              : undefined
          }
        />
      ) : (
        <DeckList
          decks={filteredDecks}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
};

export default Decks;