// Mock AsyncStorage implementation for build-time compatibility
// In a production app, this would use actual AsyncStorage or a database

const storage: Map<string, string> = new Map();

export const AsyncStorage = {
  getItem: async (key: string): Promise<string | null> => {
    return storage.get(key) ?? null;
  },
  
  setItem: async (key: string, value: string): Promise<void> => {
    storage.set(key, value);
  },
  
  removeItem: async (key: string): Promise<void> => {
    storage.delete(key);
  },
  
  multiSet: async (items: [string, string][]): Promise<void> => {
    items.forEach(([key, value]) => storage.set(key, value));
  },
  
  multiGet: async (keys: string[]): Promise<[string, string | null][]> => {
    return keys.map(key => [key, storage.get(key) ?? null]);
  },
  
  getAllKeys: async (): Promise<string[]> => {
    return Array.from(storage.keys());
  },
  
  clear: async (): Promise<void> => {
    storage.clear();
  },
};
