import React from 'react';

const TermsOfService: React.FC = () => {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-16">
      <div className="futuristic-panel p-8 md:p-10">
        <h1 className="text-3xl font-bold text-white md:text-4xl">Terms of Service</h1>
        <div className="mt-6 space-y-5 text-slate-200">
          <p>
            By using StudySpark AI, you agree to use the platform responsibly and for lawful educational purposes.
          </p>
          <p>
            You are responsible for the content you upload, generate, or store within your flashcard decks and study sessions.
          </p>
          <p>
            We provide the service on an as-is basis and continuously improve reliability, performance, and learning features.
          </p>
          <p>
            We reserve the right to update these terms to reflect changes in functionality, laws, or product direction.
          </p>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;
