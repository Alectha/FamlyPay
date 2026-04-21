import { AsyncStorage } from '@/utils/storage';
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'famlypay_custom_pockets';

export interface CustomPocket {
  id: string;
  name: string;
  owner: string;
  balance: number;
  color: string;
  textColor: string;
  iconBg: string;
  autoBilling: boolean;
  billingDate?: string;
  nextBilling?: string;
  forMe: boolean;
  createdBy: string;
  withdrawDate?: string;
  givenBy?: string;
  contributors: Array<{
    name: string;
    amount: number;
    avatar?: string;
  }>;
}

interface PocketContextType {
  customPockets: CustomPocket[];
  isHydrated: boolean;
  addPocket: (pocket: CustomPocket) => Promise<void>;
  updatePocket: (id: string, changes: Partial<CustomPocket>) => Promise<void>;
  deletePocket: (id: string) => Promise<void>;
  hasPocketName: (name: string, excludeId?: string) => boolean;
}

const PocketContext = createContext<PocketContextType | undefined>(undefined);

export function PocketProvider({ children }: { children: React.ReactNode }) {
  const [customPockets, setCustomPockets] = useState<CustomPocket[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    const hydratePockets = async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as CustomPocket[];
          setCustomPockets(parsed);
        }
      } catch (error) {
        console.warn('Failed to load custom pockets', error);
      } finally {
        setIsHydrated(true);
      }
    };

    hydratePockets();
  }, []);

  const addPocket = async (pocket: CustomPocket) => {
    const next = [pocket, ...customPockets];
    setCustomPockets(next);
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (error) {
      console.warn('Failed to save custom pocket', error);
    }
  };

  const updatePocket = async (id: string, changes: Partial<CustomPocket>) => {
    const next = customPockets.map((pocket) =>
      pocket.id === id ? { ...pocket, ...changes } : pocket
    );
    setCustomPockets(next);
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (error) {
      console.warn('Failed to update custom pocket', error);
    }
  };

  const deletePocket = async (id: string) => {
    const next = customPockets.filter((pocket) => pocket.id !== id);
    setCustomPockets(next);
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (error) {
      console.warn('Failed to delete custom pocket', error);
    }
  };

  const hasPocketName = (name: string, excludeId?: string) => {
    const normalized = name.trim().toLowerCase();
    if (!normalized) {
      return false;
    }
    return customPockets.some(
      (pocket) =>
        pocket.id !== excludeId && pocket.name.trim().toLowerCase() === normalized
    );
  };

  const value = useMemo(
    () => ({
      customPockets,
      isHydrated,
      addPocket,
      updatePocket,
      deletePocket,
      hasPocketName,
    }),
    [customPockets, isHydrated]
  );

  return <PocketContext.Provider value={value}>{children}</PocketContext.Provider>;
}

export function usePocket() {
  const context = useContext(PocketContext);
  if (context === undefined) {
    throw new Error('usePocket must be used within a PocketProvider');
  }
  return context;
}
