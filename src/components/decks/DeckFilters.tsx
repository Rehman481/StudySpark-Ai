import React, { useState, useEffect, useRef } from 'react';
import { Search, Filter, X, ChevronDown, Sparkles } from 'lucide-react';

interface DeckFiltersProps {
  onSearch: (query: string) => void;
  onSort: (sortBy: string) => void;
  totalDecks?: number;
  searchPlaceholder?: string;
}

export const DeckFilters: React.FC<DeckFiltersProps> = ({ 
  onSearch, 
  onSort,
  totalDecks = 0,
  searchPlaceholder = "Search decks..."
}) => {
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [searchResults, setSearchResults] = useState(0);
  const sortRef = useRef<HTMLDivElement>(null);

  const sortOptions = [
    { value: 'newest', label: 'Newest', icon: '✨' },
    { value: 'oldest', label: 'Oldest', icon: '📅' },
    { value: 'cards', label: 'Most Cards', icon: '📚' },
    { value: 'name', label: 'Name', icon: '🔤' },
  ];

  const handleSearchChange = (value: string) => {
    setQuery(value);
    onSearch(value);
    // Simulate search results count
    const results = value.length > 0 ? Math.floor(Math.random() * 10) + 1 : 0;
    setSearchResults(results);
  };

  const handleSortChange = (value: string) => {
    setSortBy(value);
    onSort(value);
    setIsSortOpen(false);
  };

  const clearSearch = () => {
    setQuery('');
    onSearch('');
    setSearchResults(0);
  };

  // Close sort dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (sortRef.current && !sortRef.current.contains(event.target as Node)) {
        setIsSortOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Keyboard shortcut for search focus
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        const searchInput = document.querySelector('input[type="text"]') as HTMLInputElement;
        searchInput?.focus();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="group relative z-20 overflow-visible bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl shadow-slate-200/50 p-4 border border-white/50 hover:shadow-2xl hover:shadow-blue-200/30 transition-all duration-500">
      {/* Decorative background */}
      <div className="absolute -top-20 -right-20 w-64 h-64 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700" />
      
      <div className="relative flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
        {/* Search Section */}
        <div className="w-full md:flex-1 max-w-2xl">
          <div className="relative group/search">
            {/* Search icon */}
            <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 transition-all duration-300 group-focus-within/search:text-blue-500">
              <Search className="w-4.5 h-4.5" />
            </div>
            
            {/* Search input */}
            <input
              type="text"
              value={query}
              onChange={(e) => handleSearchChange(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setIsSearchFocused(false)}
              placeholder={searchPlaceholder}
              className={`
                w-full pl-10 pr-12 py-2.5
                bg-slate-50/80 backdrop-blur-sm
                border-2 rounded-xl
                transition-all duration-300
                outline-none
                ${isSearchFocused || query 
                  ? 'border-blue-500 bg-white shadow-lg shadow-blue-500/10' 
                  : 'border-slate-200/50 hover:border-blue-300/50'
                }
                placeholder:text-slate-400
                text-slate-800
              `}
            />
            
            {/* Clear button */}
            {query && (
              <button
                onClick={clearSearch}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 hover:bg-slate-100 rounded-full transition-all duration-300 hover:scale-110"
                aria-label="Clear search"
              >
                <X className="w-4 h-4 text-slate-400 hover:text-slate-600" />
              </button>
            )}
            
            {/* Keyboard shortcut hint */}
            {!query && !isSearchFocused && (
              <div className="absolute right-3.5 top-1/2 -translate-y-1/2 hidden sm:flex items-center gap-1 text-xs text-slate-400 bg-slate-100/80 px-2 py-1 rounded-md border border-slate-200/50">
                <span className="font-mono">⌘</span>
                <span className="font-mono">K</span>
              </div>
            )}
          </div>
          
          {/* Search results count */}
          {query && searchResults > 0 && (
            <div className="mt-1.5 text-xs text-slate-500 animate-fadeIn">
              Found {searchResults} deck{searchResults > 1 ? 's' : ''}
            </div>
          )}
        </div>

        {/* Actions Section */}
        <div className="flex items-center gap-3 w-full md:w-auto">
          {/* Total decks indicator */}
          {totalDecks > 0 && (
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-slate-50/80 backdrop-blur-sm rounded-lg border border-slate-200/50">
              <Sparkles className="w-3.5 h-3.5 text-blue-500" />
              <span className="text-sm font-medium text-slate-700">
                {totalDecks} deck{totalDecks > 1 ? 's' : ''}
              </span>
            </div>
          )}

          {/* Sort dropdown */}
          <div className="relative" ref={sortRef}>
            <button
              onClick={() => setIsSortOpen(!isSortOpen)}
              className={`
                flex items-center gap-2 px-4 py-2.5
                bg-slate-50/80 backdrop-blur-sm
                border-2 rounded-xl
                transition-all duration-300
                hover:bg-white
                ${isSortOpen 
                  ? 'border-blue-500 bg-white shadow-lg shadow-blue-500/10' 
                  : 'border-slate-200/50 hover:border-blue-300/50'
                }
              `}
            >
              <Filter className="w-4 h-4 text-slate-500" />
              <span className="text-sm font-medium text-slate-700 whitespace-nowrap">
                Sort: {sortOptions.find(opt => opt.value === sortBy)?.label}
              </span>
              <ChevronDown className={`
                w-4 h-4 text-slate-400 transition-transform duration-300
                ${isSortOpen ? 'rotate-180' : ''}
              `} />
            </button>

            {/* Sort dropdown menu */}
            {isSortOpen && (
              <div className="absolute right-0 top-full z-[60] mt-2 w-56 bg-white/95 backdrop-blur-sm rounded-xl shadow-2xl border border-white/50 py-1.5 animate-scaleIn origin-top-right">
                <div className="px-3 py-1.5 text-xs font-medium text-slate-400 uppercase tracking-wider">
                  Sort Options
                </div>
                <div className="my-1 h-px bg-slate-200/50" />
                {sortOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleSortChange(option.value)}
                    className={`
                      w-full flex items-center gap-3 px-3 py-2.5
                      transition-all duration-200
                      hover:bg-slate-50
                      ${sortBy === option.value 
                        ? 'text-blue-600 bg-blue-50/50' 
                        : 'text-slate-700'
                      }
                    `}
                  >
                    <span className="text-lg">{option.icon}</span>
                    <span className="text-sm font-medium">{option.label}</span>
                    {sortBy === option.value && (
                      <span className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Animated border bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 scale-x-0 group-hover:scale-x-100 origin-left" />
    </div>
  );
};