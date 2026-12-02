import type { PersistedData } from '../types';

const LOCAL_STORAGE_KEY = 'aoe4-copilot-persisted-v1';

export async function loadPersistedData(): Promise<PersistedData | null> {
  if (window.aoe4Overlay?.isElectron) {
    try {
      return await window.aoe4Overlay.loadData();
    } catch {
      return null;
    }
  }
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as PersistedData;
  } catch {
    return null;
  }
}

export async function savePersistedData(data: PersistedData): Promise<void> {
  if (window.aoe4Overlay?.isElectron) {
    try {
      await window.aoe4Overlay.saveData(data);
      return;
    } catch {
      // Fallback to localStorage below
    }
  }
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors
  }
}
