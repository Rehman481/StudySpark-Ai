import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ShieldCheck, BookOpenText } from 'lucide-react';

interface FooterProps {
  isDark: boolean;
}

export const Footer: React.FC<FooterProps> = ({ isDark }) => {
  const footerClasses = isDark
    ? 'border-white/10 bg-slate-950/80 text-slate-200'
    : 'border-slate-200/80 bg-white/80 text-slate-700';

  return (
    <footer className={`border-t backdrop-blur-xl ${footerClasses}`}>
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/40 bg-cyan-500/10 shadow-[0_0_18px_rgba(103,232,249,0.25)]">
              <Sparkles className="h-5 w-5 text-cyan-300" />
            </span>
            <div>
              <p className="text-lg font-semibold">StudySpark AI</p>
              <p className={`text-sm ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                Learn smarter, keep growing.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm">
            <Link to="/privacy-policy" className={`transition-colors hover:text-cyan-400 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              Privacy Policy
            </Link>
            <Link to="/terms" className={`transition-colors hover:text-cyan-400 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              Terms
            </Link>
            <Link to="/contact" className={`transition-colors hover:text-cyan-400 ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
              Contact
            </Link>
          </div>

          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.18em]">
            <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 ${isDark ? 'border-white/10 bg-slate-900/80 text-slate-300' : 'border-slate-200 bg-slate-100 text-slate-600'}`}>
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              Secure
            </span>
            <span className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 ${isDark ? 'border-white/10 bg-slate-900/80 text-slate-300' : 'border-slate-200 bg-slate-100 text-slate-600'}`}>
              <BookOpenText className="h-3.5 w-3.5 text-cyan-400" />
              AI Study
            </span>
          </div>
        </div>

        <div className={`mt-6 border-t pt-4 text-center text-sm ${isDark ? 'border-white/10 text-slate-400' : 'border-slate-200 text-slate-500'}`}>
          © 2024 StudySpark AI. All rights reserved.
        </div>
      </div>
    </footer>
  );
};