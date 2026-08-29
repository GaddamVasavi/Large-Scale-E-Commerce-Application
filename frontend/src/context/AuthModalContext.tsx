import React, { createContext, useContext, useState, useEffect } from 'react';

export interface AuthModalContextType {
  state: Record<string, any>;
  updateState: (key: string, val: any) => void;
  resetState: () => void;
}

const AuthModalContext = createContext<AuthModalContextType | undefined>(undefined);

/**
 * AuthModalContext Provider
 * Global login/register modal popup controllers
 */
export const AuthModalProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<Record<string, any>>({ isInitialized: true });

  const updateState = (key: string, val: any) => {
    setState(prev => ({ ...prev, [key]: val }));
  };

  const resetState = () => {
    setState({ isInitialized: true });
  };

  return (
    <AuthModalContext.Provider value={{ state, updateState, resetState }}>
      {children}
    </AuthModalContext.Provider>
  );
};

export const useAuthModalContext = () => {
  const context = useContext(AuthModalContext);
  if (!context) {
    throw new Error('useAuthModalContext must be used within a AuthModalProvider');
  }
  return context;
};

export default AuthModalContext;
