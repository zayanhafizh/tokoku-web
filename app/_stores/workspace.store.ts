"use client";

import { createContext, createElement, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { useStore } from "zustand";
import { persist } from "zustand/middleware";
import { createStore } from "zustand/vanilla";

type WorkspaceState = {
  businessId: string | null;
  storeId: string | null;
  hasHydrated: boolean;
  setBusinessId: (id: string | null) => void;
  setStoreId: (id: string | null) => void;
};

function createWorkspaceStore() {
  return createStore<WorkspaceState>()(
    persist(
      (set) => ({
        businessId: null,
        storeId: null,
        hasHydrated: false,
        setBusinessId: (id) => set({ businessId: id, storeId: null }),
        setStoreId: (id) => set({ storeId: id }),
      }),
      {
        name: "tokoku-workspace",
        skipHydration: true,
        partialize: (state) => ({ businessId: state.businessId, storeId: state.storeId }),
      },
    ),
  );
}

type WorkspaceStore = ReturnType<typeof createWorkspaceStore>;

const WorkspaceStoreContext = createContext<WorkspaceStore | null>(null);

export function WorkspaceStoreProvider({ children }: { children: ReactNode }) {
  const [store] = useState(createWorkspaceStore);

  useEffect(() => {
    const markHydrated = () => store.setState({ hasHydrated: true });

    try {
      Promise.resolve(store.persist.rehydrate()).then(markHydrated, markHydrated);
    } catch {
      markHydrated();
    }
  }, [store]);

  return createElement(WorkspaceStoreContext.Provider, { value: store }, children);
}

export function useWorkspaceStore<T>(selector: (state: WorkspaceState) => T): T {
  const store = useContext(WorkspaceStoreContext);

  if (!store) {
    throw new Error("useWorkspaceStore harus dipakai di dalam WorkspaceStoreProvider");
  }

  return useStore(store, selector);
}
