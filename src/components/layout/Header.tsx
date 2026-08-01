import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sparkles, Menu, X, Plus, Moon, SunMedium } from 'lucide-react';
import { Button } from '../common/Button';

interface HeaderProps {
  isDark: boolean;
  onToggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({ isDark, onToggleTheme }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleCreateClick = () => {
    navigate('/create');
    setIsMenuOpen(false);
  };

  const shellClasses = isDark
    ? 'border-white/10 bg-slate-950/75 text-slate-100 shadow-[0_0_30px_rgba(59,130,246,0.08)]'
    : 'border-slate-200/80 bg-white/80 text-slate-900 shadow-[0_10px_30px_rgba(15,23,42,0.08)]';

  const navLinkClasses = isDark
    ? 'text-slate-200 hover:text-cyan-300'
    : 'text-slate-700 hover:text-cyan-600';

  const mobilePanelClasses = isDark
    ? 'border-white/10 bg-slate-950/90'
    : 'border-slate-200/80 bg-white/90';

  return (
    <header className={`sticky top-0 z-40 border-b backdrop-blur-xl ${shellClasses}`}>
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link to="/" className="group flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/40 bg-cyan-400/10 shadow-[0_0_18px_rgba(103,232,249,0.35)] transition-transform duration-300 group-hover:scale-110">
              <Sparkles className="h-5 w-5 text-cyan-300" />
            </span>
            <span className="text-xl font-bold bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">
              StudySpark
            </span>
          </Link>

          <div className="hidden items-center gap-4 md:flex">
            <nav className="flex items-center gap-6">
              <Link to="/dashboard" className={`transition-colors duration-200 ${navLinkClasses}`}>
                Dashboard
              </Link>
              <Link to="/decks" className={`transition-colors duration-200 ${navLinkClasses}`}>
                My Decks
              </Link>
            </nav>

            <button
              type="button"
              onClick={onToggleTheme}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-200 ${
                isDark
                  ? 'border-white/10 bg-slate-900/80 text-amber-300 hover:bg-slate-800'
                  : 'border-slate-200 bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
              aria-label="Toggle dark mode"
            >
              {isDark ? <SunMedium className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <Button variant="primary" size="sm" onClick={handleCreateClick}>
              <Plus className="mr-1 h-4 w-4" />
              Create
            </Button>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={onToggleTheme}
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full border ${
                isDark ? 'border-white/10 bg-slate-900/80 text-amber-300' : 'border-slate-200 bg-slate-100 text-slate-700'
              }`}
              aria-label="Toggle dark mode"
            >
              {isDark ? <SunMedium className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              className={`rounded-lg border p-2 ${isDark ? 'border-white/10 bg-slate-900/80 text-slate-100' : 'border-slate-200 bg-slate-100 text-slate-700'}`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className={`md:hidden border-t py-4 animate-slide-in ${mobilePanelClasses}`}>
            <div className="flex flex-col gap-3">
              <Link
                to="/dashboard"
                className={`rounded-lg px-3 py-2 transition-colors ${
                  isDark ? 'text-slate-200 hover:bg-slate-800/80' : 'text-slate-700 hover:bg-slate-100'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Dashboard
              </Link>
              <Link
                to="/decks"
                className={`rounded-lg px-3 py-2 transition-colors ${
                  isDark ? 'text-slate-200 hover:bg-slate-800/80' : 'text-slate-700 hover:bg-slate-100'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                My Decks
              </Link>
              <Button variant="primary" onClick={handleCreateClick}>
                Create New Deck
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};