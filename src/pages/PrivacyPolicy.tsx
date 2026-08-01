import React from 'react';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-16">
      <div className="futuristic-panel border-slate-200 bg-white/80 p-8 shadow-lg shadow-slate-200/40 backdrop-blur-xl md:p-10 dark:border-white/10 dark:bg-slate-900/70 dark:shadow-black/20">
        <h1 className="text-3xl font-bold text-slate-900 md:text-4xl dark:text-white">
          Privacy Policy
        </h1>

        <div className="mt-6 space-y-5 text-slate-600 dark:text-slate-200">
          <p>
            StudySpark AI is committed to protecting your privacy. We only
            collect the information needed to provide a secure and personalized
            learning experience.
          </p>

          <p>
            Your study decks, activity progress, and account preferences may be
            stored locally in the browser or in our secure systems to improve
            app performance and recall.
          </p>

          <p>
            We do not sell personal data. Information is used only for app
            functionality, analytics, product improvement, and account security.
          </p>

          <p>
            If you have questions about data handling, contact our support team
            through the Contact page.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;