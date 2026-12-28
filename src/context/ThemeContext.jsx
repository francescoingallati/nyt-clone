import { useState, useEffect } from 'react';
import { ThemeContext } from '../hooks/useTheme';
import { loadFromStorage, saveToStorage } from '../utils/storage';

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() =>
    loadFromStorage('theme', 'light') === 'dark' ? 'dark' : 'light'
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    saveToStorage('theme', theme);
  }, [theme]);

  function toggleTheme() {
    setTheme((t) => (t === 'light' ? 'dark' : 'light'));
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}