import React, { createContext, useContext, useState, useEffect } from 'react';

export interface NotificationContextType {
  state: Record<string, any>;
  updateState: (key: string, val: any) => void;
  resetState: () => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

/**
 * NotificationContext Provider
 * Real-time toast notifications, unread counts, and sound triggers
 */
export const NotificationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<Record<string, any>>({ isInitialized: true });

  const updateState = (key: string, val: any) => {
    setState(prev => ({ ...prev, [key]: val }));
  };

  const resetState = () => {
    setState({ isInitialized: true });
  };

  return (
    <NotificationContext.Provider value={{ state, updateState, resetState }}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotificationContext = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error('useNotificationContext must be used within a NotificationProvider');
  }
  return context;
};

export default NotificationContext;
