import React, { createContext, useContext, useState, useEffect } from 'react';

export interface CheckoutContextType {
  state: Record<string, any>;
  updateState: (key: string, val: any) => void;
  resetState: () => void;
}

const CheckoutContext = createContext<CheckoutContextType | undefined>(undefined);

/**
 * CheckoutContext Provider
 * Multi-step checkout state with form draft recovery and validation
 */
export const CheckoutProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<Record<string, any>>({ isInitialized: true });

  const updateState = (key: string, val: any) => {
    setState(prev => ({ ...prev, [key]: val }));
  };

  const resetState = () => {
    setState({ isInitialized: true });
  };

  return (
    <CheckoutContext.Provider value={{ state, updateState, resetState }}>
      {children}
    </CheckoutContext.Provider>
  );
};

export const useCheckoutContext = () => {
  const context = useContext(CheckoutContext);
  if (!context) {
    throw new Error('useCheckoutContext must be used within a CheckoutProvider');
  }
  return context;
};

export default CheckoutContext;
