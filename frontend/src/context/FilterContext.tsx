import React, { createContext, useContext, useState, useEffect } from 'react';

export interface FilterContextType {
  state: Record<string, any>;
  updateState: (key: string, val: any) => void;
  resetState: () => void;
}

const FilterContext = createContext<FilterContextType | undefined>(undefined);

/**
 * FilterContext Provider
 * Faceted filter state with URL query synchronization
 */
export const FilterProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<Record<string, any>>({ isInitialized: true });

  const updateState = (key: string, val: any) => {
    setState(prev => ({ ...prev, [key]: val }));
  };

  const resetState = () => {
    setState({ isInitialized: true });
  };

  return (
    <FilterContext.Provider value={{ state, updateState, resetState }}>
      {children}
    </FilterContext.Provider>
  );
};

export const useFilterContext = () => {
  const context = useContext(FilterContext);
  if (!context) {
    throw new Error('useFilterContext must be used within a FilterProvider');
  }
  return context;
};

export default FilterContext;
