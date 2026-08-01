import React from 'react';

const ContactPage: React.FC = () => {
  return (
    <div className="container mx-auto max-w-4xl px-4 py-16">
      <div className="futuristic-panel border-slate-200 bg-white/80 p-8 shadow-lg shadow-slate-200/40 backdrop-blur-xl md:p-10 dark:border-white/10 dark:bg-slate-900/70 dark:shadow-black/20">
        <h1 className="text-3xl font-bold text-slate-900 md:text-4xl dark:text-white">
          Contact Us
        </h1>

        <div className="mt-6 space-y-5 text-slate-600 dark:text-slate-200">
          <p>
            We’d love to hear from you. Reach out for support, feature
            requests, partnerships, or feedback.
          </p>

          <div className="rounded-2xl border border-cyan-500/20 bg-slate-100/80 p-5 text-slate-700 dark:border-cyan-400/20 dark:bg-slate-950/70 dark:text-slate-200">
            <p>
              <strong className="text-slate-900 dark:text-white">
                Email:
              </strong>{' '}
              support@studyspark.ai
            </p>

            <p className="mt-2">
              <strong className="text-slate-900 dark:text-white">
                Hours:
              </strong>{' '}
              Monday to Friday, 9:00 AM – 6:00 PM
            </p>
          </div>

          <p>
            We typically respond within 1–2 business days.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;