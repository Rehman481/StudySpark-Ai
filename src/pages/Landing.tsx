import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Zap,
  Brain,
  BookOpen,
  ArrowRight,
  ShieldCheck,
  Gauge,
  ArrowUpRight,
} from 'lucide-react';
import { Button } from '@/components/common/Button';

const Landing: React.FC = () => {
  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-50 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-white">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(96,165,250,0.14),transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.10),transparent_20%)] dark:bg-[radial-gradient(circle_at_top,_rgba(96,165,250,0.18),transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(168,85,247,0.14),transparent_20%)]" />

      {/* Hero Section */}
      <section className="relative px-4 py-20 sm:py-24">
        <div className="container mx-auto max-w-6xl">
          <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            {/* Hero Content */}
            <div className="animate-fade-in">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 text-sm font-medium text-cyan-700 shadow-[0_0_20px_rgba(103,232,249,0.12)] dark:border-cyan-400/30 dark:bg-cyan-500/10 dark:text-cyan-200 dark:shadow-[0_0_20px_rgba(103,232,249,0.18)]">
                <Sparkles className="h-4 w-4" />
                Built for fast, focused learning
              </div>

              <h1 className="text-4xl font-black tracking-tight text-slate-900 md:text-6xl dark:text-white">
                Create Smart Flashcards
                <span className="mt-2 block bg-gradient-to-r from-cyan-600 via-blue-600 to-violet-600 bg-clip-text text-transparent dark:from-cyan-300 dark:via-blue-400 dark:to-violet-400">
                  with AI
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-lg text-slate-600 md:text-xl dark:text-slate-300">
                Transform any study material into adaptive, high-retention
                flashcards with a powerful AI workflow designed for modern
                learning.
              </p>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Link to="/create">
                  <Button
                    variant="primary"
                    size="lg"
                    className="w-full sm:w-auto"
                  >
                    Get Started
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>

                <Link to="/dashboard">
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full border-slate-300 bg-white/70 text-slate-800 hover:bg-slate-100 sm:w-auto dark:border-white/10 dark:bg-slate-900/50 dark:text-slate-100 dark:hover:bg-slate-800"
                  >
                    View Dashboard
                  </Button>
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-slate-600 dark:text-slate-300">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-cyan-600 dark:text-cyan-300" />
                  AI-generated decks
                </div>

                <div className="flex items-center gap-2">
                  <Gauge className="h-4 w-4 text-violet-600 dark:text-violet-300" />
                  Real-time progress
                </div>
              </div>
            </div>

            {/* Hero Preview Card */}
            <div className="relative mx-auto w-full max-w-xl animate-float">
              <div className="futuristic-panel border-slate-200 bg-white/80 p-5 shadow-xl shadow-slate-200/50 backdrop-blur-xl sm:p-7 dark:border-white/10 dark:bg-slate-900/70 dark:shadow-black/20">
                <div className="absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent dark:via-cyan-300" />

                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                      Neural Deck
                    </p>

                    <h2 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">
                      Biology Revision
                    </h2>
                  </div>

                  <div className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-1 text-xs font-medium text-emerald-700 dark:border-emerald-400/40 dark:bg-emerald-400/10 dark:text-emerald-200">
                    94% mastery
                  </div>
                </div>

                <div className="space-y-4">
                  {/* Question Card */}
                  <div className="rounded-2xl border border-cyan-500/20 bg-slate-100/80 p-4 shadow-[0_0_20px_rgba(59,130,246,0.08)] dark:border-cyan-400/20 dark:bg-slate-950/70 dark:shadow-[0_0_20px_rgba(59,130,246,0.12)]">
                    <div className="mb-2 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                      <span>Question</span>
                      <span>01/12</span>
                    </div>

                    <p className="text-lg font-medium text-slate-900 dark:text-slate-100">
                      What is the primary function of mitochondria in a cell?
                    </p>
                  </div>

                  {/* AI Insight Card */}
                  <div className="rounded-2xl border border-violet-500/20 bg-gradient-to-r from-violet-500/10 to-cyan-500/10 p-4 dark:border-violet-400/20">
                    <div className="mb-2 flex items-center justify-between text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                      <span>AI Insight</span>

                      <ArrowUpRight className="h-4 w-4 text-cyan-600 dark:text-cyan-300" />
                    </div>

                    <p className="text-base text-slate-700 dark:text-slate-200">
                      Energy production via ATP synthesis and cellular
                      respiration.
                    </p>
                  </div>
                </div>

                {/* Session Pace */}
                <div className="mt-6 flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-100/80 p-3 dark:border-white/10 dark:bg-slate-900/70">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
                      Session pace
                    </p>

                    <p className="mt-1 text-xl font-semibold text-slate-900 dark:text-white">
                      +32% focus
                    </p>
                  </div>

                  <div className="h-12 w-28 overflow-hidden rounded-full border border-slate-300 bg-slate-200/80 p-1 dark:border-white/10 dark:bg-slate-800/80">
                    <div className="h-full w-[72%] rounded-full bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500 dark:from-cyan-400" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative px-4 pb-20">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-bold text-slate-900 md:text-4xl dark:text-white">
            Why Choose StudySpark?
          </h2>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              {
                icon: Zap,
                title: 'AI-Powered Generation',
                description:
                  'Generate flashcards from any text in seconds using advanced AI technology.',
                color:
                  'from-cyan-400/20 to-blue-500/20 dark:from-cyan-400/20 dark:to-blue-500/20',
              },
              {
                icon: Brain,
                title: 'Smart Learning',
                description:
                  'Track your progress and focus on cards you need to review most.',
                color:
                  'from-emerald-400/20 to-cyan-500/20 dark:from-emerald-400/20 dark:to-cyan-500/20',
              },
              {
                icon: BookOpen,
                title: 'Organized Decks',
                description:
                  'Keep your flashcards organized in decks for different subjects and topics.',
                color:
                  'from-violet-400/20 to-fuchsia-500/20 dark:from-violet-400/20 dark:to-fuchsia-500/20',
              },
            ].map(
              ({
                icon: Icon,
                title,
                description,
                color,
              }) => (
                <div
                  key={title}
                  className="futuristic-panel border-slate-200 bg-white/80 p-6 text-center shadow-lg shadow-slate-200/40 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40 dark:border-white/10 dark:bg-slate-900/70 dark:shadow-none"
                >
                  <div
                    className={`mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-200 bg-gradient-to-br ${color} dark:border-white/10`}
                  >
                    <Icon className="h-6 w-6 text-cyan-600 dark:text-cyan-200" />
                  </div>

                  <h3 className="mb-3 text-xl font-semibold text-slate-900 dark:text-white">
                    {title}
                  </h3>

                  <p className="text-slate-600 dark:text-slate-300">
                    {description}
                  </p>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative px-4 pb-20">
        <div className="container mx-auto max-w-4xl">
          <div className="futuristic-panel border-slate-200 bg-gradient-to-r from-cyan-500/10 via-white/80 to-violet-500/10 p-8 text-center shadow-xl shadow-slate-200/40 sm:p-10 dark:border-white/10 dark:from-cyan-500/10 dark:via-slate-900/70 dark:to-violet-500/10 dark:shadow-black/20">
            <h2 className="text-3xl font-bold text-slate-900 md:text-4xl dark:text-white">
              Ready to Study Smarter?
            </h2>

            <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
              Start creating AI-powered flashcards today and boost your
              learning.
            </p>

            <div className="mt-8 flex justify-center">
              <Link to="/create">
                <Button variant="primary" size="lg">
                  Create Your First Deck
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;