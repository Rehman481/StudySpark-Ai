import React from 'react';

const TermsOfService: React.FC = () => {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-10 sm:py-16">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8 md:p-10">
        <div className="border-b border-slate-200 pb-6 dark:border-slate-800">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl md:text-4xl">
            Terms of Service
          </h1>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Last updated: August 2, 2026
          </p>
        </div>

        <div className="mt-6 space-y-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
          <p>
            By using StudySpark AI, you agree to use the platform responsibly and for lawful
            educational purposes.
          </p>
          <p>
            You are responsible for the content you upload, generate, or store within your
            flashcard decks and study sessions.
          </p>
          <p>
            We provide the service on an as-is basis and continuously improve reliability,
            performance, and learning features.
          </p>
          <p>
            We reserve the right to update these terms to reflect changes in functionality,
            laws, or product direction.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;