import React, { createContext, useContext, useEffect, useState } from 'react';

interface ThemeContextValue {
  isNight: boolean;
  toggleNight: () => void;
  setNight: (val: boolean) => void;
}

const ThemeContext = createContext<ThemeContextValue>({
  isNight: false,
  toggleNight: () => {},
  setNight: () => {},
});

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isNight, setIsNight] = useState<boolean>(() => {
    try {
      return localStorage.getItem('pho-xuong-in-theme') === 'night';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isNight) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('pho-xuong-in-theme', isNight ? 'night' : 'day');
    } catch {
      // Ignore storage failures
    }
  }, [isNight]);

  const toggleNight = () => setIsNight((prev) => !prev);
  const setNight = (val: boolean) => setIsNight(val);

  return (
    <ThemeContext.Provider value={{ isNight, toggleNight, setNight }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
