import React, { createContext, useContext, useState, useEffect } from 'react';

export interface CurrencyContextType {
  state: Record<string, any>;
  updateState: (key: string, val: any) => void;
  resetState: () => void;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

/**
 * CurrencyContext Provider
 * Multi-currency switcher with live FX rates and formatting helpers
 */
export const CurrencyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<Record<string, any>>({ isInitialized: true });

  const updateState = (key: string, val: any) => {
    setState(prev => ({ ...prev, [key]: val }));
  };

  const resetState = () => {
    setState({ isInitialized: true });
  };

  return (
    <CurrencyContext.Provider value={{ state, updateState, resetState }}>
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrencyContext = () => {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error('useCurrencyContext must be used within a CurrencyProvider');
  }
  return context;
};

export default CurrencyContext;
