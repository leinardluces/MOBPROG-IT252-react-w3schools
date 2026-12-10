import { useEffect, useReducer } from 'react';
import { ThemeContext } from './theme';

function initialTheme() {
  try {
    return localStorage.getItem('leinard-theme') === 'dark';
  } catch {
    return false;
  }
}

function themeReducer(dark, action) {
  return action.type === 'toggle' ? !dark : dark;
}

export function ThemeProvider({ children }) {
  const [dark, dispatch] = useReducer(themeReducer, false, initialTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    try {
      localStorage.setItem('leinard-theme', dark ? 'dark' : 'light');
    } catch {
      // The theme still works in this session when storage is unavailable.
    }
  }, [dark]);

  return <ThemeContext.Provider value={{ dark, dispatch }}>{children}</ThemeContext.Provider>;
}
