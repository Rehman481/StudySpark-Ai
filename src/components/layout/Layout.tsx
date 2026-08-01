import React, { useEffect, useState } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isDark, setIsDark] = useState<boolean>(() => {
    const savedTheme = localStorage.getItem('studyspark-theme');
    return savedTheme ? savedTheme === 'dark' : true;
  });

  useEffect(() => {
    document.documentElement.classList.remove('dark', 'light');
    document.documentElement.classList.add(isDark ? 'dark' : 'light');
    localStorage.setItem('studyspark-theme', isDark ? 'dark' : 'light');
  }, [isDark]);

  return (
    <div className={isDark ? 'dark' : 'light'}>
      <div className="relative min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <div className="pointer-events-none absolute inset-0 bg-mesh-glow opacity-80" />
        <Header isDark={isDark} onToggleTheme={() => setIsDark((prev) => !prev)} />
        <main className="relative z-10 flex-1">
          {children}
        </main>
        <Footer isDark={isDark} />
      </div>
    </div>
  );
};

export default Layout;