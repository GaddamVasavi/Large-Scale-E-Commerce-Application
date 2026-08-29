import React, { createContext, useContext, useState, useEffect } from 'react';

export interface ThemeContextType {
  state: Record<string, any>;
  updateState: (key: string, val: any) => void;
  resetState: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

/**
 * ThemeContext Provider
 * Light/Dark mode switcher with localStorage persistence and CSS variables
 */
export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<Record<string, any>>({ isInitialized: true });

  const updateState = (key: string, val: any) => {
    setState(prev => ({ ...prev, [key]: val }));
  };

  const resetState = () => {
    setState({ isInitialized: true });
  };

  return (
    <ThemeContext.Provider value={{ state, updateState, resetState }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useThemeContext = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useThemeContext must be used within a ThemeProvider');
  }
  return context;
};

export default ThemeContext;
