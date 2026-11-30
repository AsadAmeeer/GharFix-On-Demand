import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { getGharFixTheme } from '../styles/theme';

const ThemeModeContext = createContext({
  mode: 'light',
  isDark: false,
  toggleTheme: () => {},
  setMode: () => {},
});

export const useThemeMode = () => useContext(ThemeModeContext);

export const ThemeModeProvider = ({ children }) => {
  const [mode, setMode] = useState(() => {
    try {
      const saved = localStorage.getItem('gharfix-theme');
      if (saved === 'dark' || saved === 'light') return saved;
    } catch (e) {
      // Ignore storage access errors
    }
    return 'light';
  });

  useEffect(() => {
    try {
      localStorage.setItem('gharfix-theme', mode);
    } catch (e) {
      // Ignore storage access errors
    }
    document.documentElement.setAttribute('data-theme', mode);
  }, [mode]);

  const toggleTheme = () => {
    setMode((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const muiTheme = useMemo(() => getGharFixTheme(mode), [mode]);

  const contextValue = useMemo(
    () => ({
      mode,
      isDark: mode === 'dark',
      toggleTheme,
      setMode,
    }),
    [mode]
  );

  return (
    <ThemeModeContext.Provider value={contextValue}>
      <ThemeProvider theme={muiTheme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeModeContext.Provider>
  );
};
