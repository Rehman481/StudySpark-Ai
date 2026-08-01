import React from 'react';
import { clsx } from 'clsx';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  loading = false,
  className,
  children,
  disabled,
  ...props
}) => {
  const baseStyles = 'group relative inline-flex items-center justify-center overflow-hidden rounded-xl font-medium tracking-[0.01em] transition-all duration-300 ease-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-950 active:scale-[0.98] disabled:cursor-not-allowed';

  const variants = {
    primary: 'bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 text-white shadow-[0_0_18px_rgba(96,165,250,0.35)] hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgba(96,165,250,0.5)] focus:ring-cyan-400 before:absolute before:inset-0 before:bg-white/15 before:opacity-0 before:transition-opacity before:duration-300 group-hover:before:opacity-100',
    secondary: 'border border-white/10 bg-slate-800/80 text-slate-100 hover:-translate-y-0.5 hover:bg-slate-700 focus:ring-slate-500',
    outline: 'border border-cyan-400/60 bg-cyan-500/5 text-cyan-100 hover:-translate-y-0.5 hover:bg-cyan-500/10 focus:ring-cyan-400',
    danger: 'bg-red-600 text-white hover:-translate-y-0.5 hover:bg-red-700 focus:ring-red-500',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg',
  };

  return (
    <button
      className={clsx(
        baseStyles,
        variants[variant],
        sizes[size],
        (disabled || loading) && 'pointer-events-none opacity-70',
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      <span className="relative z-10 flex items-center justify-center gap-2">
        {loading && (
          <svg
            className="h-4 w-4 animate-spin text-current"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
        <span className={clsx(loading && 'animate-pulse')}>{loading ? 'Loading...' : children}</span>
      </span>
    </button>
  );
};