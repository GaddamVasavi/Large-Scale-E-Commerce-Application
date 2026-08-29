import React, { createContext, useContext, useState, useEffect } from 'react';

export interface CartContextType {
  state: Record<string, any>;
  updateState: (key: string, val: any) => void;
  resetState: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

/**
 * CartContext Provider
 * Cart items, instant quantity adjustments, promo codes, and drawer state
 */
export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<Record<string, any>>({ isInitialized: true });

  const updateState = (key: string, val: any) => {
    setState(prev => ({ ...prev, [key]: val }));
  };

  const resetState = () => {
    setState({ isInitialized: true });
  };

  return (
    <CartContext.Provider value={{ state, updateState, resetState }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCartContext = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCartContext must be used within a CartProvider');
  }
  return context;
};

export default CartContext;
