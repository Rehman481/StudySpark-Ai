import React from 'react';
import { LucideIcon } from 'lucide-react';
import { clsx } from 'clsx';

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: number;
  color?: 'primary' | 'green' | 'purple' | 'orange';
  className?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  icon: Icon,
  label,
  value,
  color = 'primary',
  className = '',
}) => {
  const colors = {
    primary: {
      bg: 'bg-cyan-500/10',
      text: 'text-cyan-600 dark:text-cyan-300',
      border: 'border-cyan-400/20',
      glow: 'shadow-cyan-500/10 dark:shadow-cyan-500/20',
      hover: 'hover:shadow-cyan-500/20 hover:border-cyan-400/40 dark:hover:shadow-cyan-500/30',
      iconBg: 'bg-gradient-to-br from-cyan-400/15 to-blue-500/15',
    },
    green: {
      bg: 'bg-emerald-500/10',
      text: 'text-emerald-600 dark:text-emerald-300',
      border: 'border-emerald-400/20',
      glow: 'shadow-emerald-500/10 dark:shadow-emerald-500/20',
      hover: 'hover:shadow-emerald-500/20 hover:border-emerald-400/40 dark:hover:shadow-emerald-500/30',
      iconBg: 'bg-gradient-to-br from-emerald-400/15 to-cyan-500/15',
    },
    purple: {
      bg: 'bg-violet-500/10',
      text: 'text-violet-600 dark:text-violet-300',
      border: 'border-violet-400/20',
      glow: 'shadow-violet-500/10 dark:shadow-violet-500/20',
      hover: 'hover:shadow-violet-500/20 hover:border-violet-400/40 dark:hover:shadow-violet-500/30',
      iconBg: 'bg-gradient-to-br from-violet-400/15 to-fuchsia-500/15',
    },
    orange: {
      bg: 'bg-orange-500/10',
      text: 'text-orange-600 dark:text-orange-300',
      border: 'border-orange-400/20',
      glow: 'shadow-orange-500/10 dark:shadow-orange-500/20',
      hover: 'hover:shadow-orange-500/20 hover:border-orange-400/40 dark:hover:shadow-orange-500/30',
      iconBg: 'bg-gradient-to-br from-orange-400/15 to-yellow-500/15',
    },
  };

  const style = colors[color];

  return (
    <div
      className={clsx(
        'group relative overflow-hidden',
        'rounded-2xl border p-4 shadow-sm backdrop-blur-xl sm:p-6',
        'border-slate-200 bg-white dark:border-white/10 dark:bg-slate-900/60 dark:shadow-neon',
        style.border,
        'transition-all duration-500',
        style.glow,
        style.hover,
        'hover:-translate-y-1 hover:scale-[1.01]',
        className
      )}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-cyan-500/5 opacity-0 dark:opacity-70" />
      <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-to-br from-cyan-500/10 to-violet-500/10 blur-2xl transition-transform duration-700 group-hover:scale-150" />

      <div className="relative flex items-center gap-3 sm:gap-4">
        <div
          className={clsx(
            'relative h-11 w-11 shrink-0 rounded-xl border',
            'flex items-center justify-center',
            'transition-all duration-500',
            'border-slate-200 dark:border-white/10',
            style.iconBg,
            'group-hover:scale-110 group-hover:rotate-[-5deg]',
            'shadow-md',
            'sm:h-14 sm:w-14'
          )}
        >
          <Icon
            className={clsx(
              'h-5 w-5 transition-all duration-500 sm:h-7 sm:w-7',
              style.text,
              'group-hover:scale-110'
            )}
          />
          <div
            className={clsx(
              'absolute inset-0 rounded-xl opacity-0 transition-opacity duration-500 group-hover:opacity-100',
              'bg-gradient-to-br from-transparent to-white/10'
            )}
          />
        </div>

        <div className="min-w-0 flex-1">
          <p className="truncate text-[10px] font-medium uppercase tracking-[0.15em] text-slate-500 dark:text-slate-400 sm:text-xs sm:tracking-[0.2em]">
            {label}
          </p>
          <div className="mt-1 flex items-baseline gap-2 sm:mt-2">
            <p className="text-2xl font-bold text-slate-900 transition-all duration-300 group-hover:scale-105 group-hover:text-cyan-600 dark:text-white dark:group-hover:text-cyan-200 sm:text-3xl">
              {value}
            </p>
            <span className="animate-pulse text-xs text-emerald-600 opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:text-emerald-400">
              ↑
            </span>
          </div>
        </div>
      </div>

      <div
        className={clsx(
          'absolute bottom-0 left-0 right-0 h-0.5',
          'bg-gradient-to-r from-transparent via-cyan-400 to-transparent',
          'opacity-0 transition-opacity duration-500 group-hover:opacity-100',
          'origin-left scale-x-0 group-hover:scale-x-100'
        )}
      />
    </div>
  );
};