import { STORAGE_KEYS } from "../constants/storage-keys";

type StorageKey = keyof typeof STORAGE_KEYS;

export const storageManagement = {
  get: <T>(key: StorageKey): T | null => {
    const item = sessionStorage.getItem(STORAGE_KEYS[key]);
    if (!item) return null;
    try {
      return JSON.parse(item) as T;
    } catch (error) {
      console.error(`Error parsing sessionStorage item ${key}:`, error);
      return null;
    }
  },

  set: <T>(key: StorageKey, value: T): void => {
    try {
      const stringified = JSON.stringify(value);
      sessionStorage.setItem(STORAGE_KEYS[key], stringified);
    } catch (error) {
      console.error(`Error setting sessionStorage item ${key}:`, error);
    }
  },

  update: <T extends object>(key: StorageKey, value: Partial<T>): void => {
    const existing = storageManagement.get<T>(key);
    if (!existing) {
      storageManagement.set(key, value as T);
      return;
    }
    const updated = { ...existing, ...value };
    storageManagement.set(key, updated);
  },

  delete: (key: StorageKey): void => {
    sessionStorage.removeItem(STORAGE_KEYS[key]);
  },

  clearAll: (): void => {
    Object.values(STORAGE_KEYS).forEach((key) => sessionStorage.removeItem(key));
  },
};
