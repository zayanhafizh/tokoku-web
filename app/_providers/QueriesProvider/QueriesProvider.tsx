'use client';

import { createContext, useContext, useMemo, type ReactNode } from 'react';
import { appQuery } from '../../_queries';

type QueriesContextType = typeof appQuery;

const QueriesContext = createContext<QueriesContextType | undefined>(
  undefined
);

interface QueriesProviderProps {
  children: ReactNode;
}

export default function QueriesProvider({ children }: QueriesProviderProps) {
  const queries = useMemo(() => appQuery, []);

  return (
    <QueriesContext.Provider value={queries}>
      {children}
    </QueriesContext.Provider>
  );
}

export function useAppQueries() {
  const context = useContext(QueriesContext);

  if (context === undefined) {
    throw new Error('useAppQueries must be used within QueriesProvider');
  }

  return context;
}
