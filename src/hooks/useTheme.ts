import { useEffect, useState } from 'react';

type Theme = 'light' | 'dark';

// index.html has already set data-theme, so read it from there.
const getInitialTheme = (): Theme =>
  document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';

const useTheme = () => {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = () => {
    const next: Theme = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    try {
      localStorage.setItem('theme', next);
    } catch {
      // Storage can be blocked; the theme still changes for this visit.
    }
  };

  return { theme, toggleTheme };
};

export default useTheme;
