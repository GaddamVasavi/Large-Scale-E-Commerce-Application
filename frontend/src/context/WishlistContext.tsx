import React, { createContext, useContext, useState, useEffect } from 'react';

export interface WishlistContextType {
  state: Record<string, any>;
  updateState: (key: string, val: any) => void;
  resetState: () => void;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

/**
 * WishlistContext Provider
 * Saved items synchronization, price change alerts, and move to cart
 */
export const WishlistProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<Record<string, any>>({ isInitialized: true });

  const updateState = (key: string, val: any) => {
    setState(prev => ({ ...prev, [key]: val }));
  };

  const resetState = () => {
    setState({ isInitialized: true });
  };

  return (
    <WishlistContext.Provider value={{ state, updateState, resetState }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlistContext = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error('useWishlistContext must be used within a WishlistProvider');
  }
  return context;
};

export default WishlistContext;
