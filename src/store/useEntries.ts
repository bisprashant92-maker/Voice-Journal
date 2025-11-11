import { create } from 'zustand';
import { Entry, EntryInput, EntryUpdate } from '../types';
import * as db from '../db';

interface EntriesState {
  entries: Entry[];
  isLoading: boolean;
  error: string | null;
  
  // Actions
  loadEntries: () => Promise<void>;
  addEntry: (input: EntryInput) => Promise<Entry>;
  updateEntry: (id: string, update: EntryUpdate) => Promise<void>;
  deleteEntry: (id: string) => Promise<void>;
  refreshEntry: (id: string) => Promise<void>;
  searchEntries: (query: string) => Promise<void>;
  filterByMood: (mood: string) => Promise<void>;
  filterByDateRange: (start: number, end: number) => Promise<void>;
  clearFilter: () => Promise<void>;
}

export const useEntries = create<EntriesState>((set, get) => ({
  entries: [],
  isLoading: false,
  error: null,
  
  loadEntries: async () => {
    set({ isLoading: true, error: null });
    try {
      const entries = await db.listEntries();
      set({ entries, isLoading: false });
    } catch (error) {
      console.error('Failed to load entries:', error);
      set({ error: (error as Error).message, isLoading: false });
    }
  },
  
  addEntry: async (input: EntryInput) => {
    set({ isLoading: true, error: null });
    try {
      const entry = await db.insertEntry(input);
      set((state) => ({
        entries: [entry, ...state.entries],
        isLoading: false,
      }));
      return entry;
    } catch (error) {
      console.error('Failed to add entry:', error);
      set({ error: (error as Error).message, isLoading: false });
      throw error;
    }
  },
  
  updateEntry: async (id: string, update: EntryUpdate) => {
    set({ isLoading: true, error: null });
    try {
      const updatedEntry = await db.updateEntry(id, update);
      if (updatedEntry) {
        set((state) => ({
          entries: state.entries.map((e) => (e.id === id ? updatedEntry : e)),
          isLoading: false,
        }));
      }
    } catch (error) {
      console.error('Failed to update entry:', error);
      set({ error: (error as Error).message, isLoading: false });
      throw error;
    }
  },
  
  deleteEntry: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      await db.deleteEntry(id);
      set((state) => ({
        entries: state.entries.filter((e) => e.id !== id),
        isLoading: false,
      }));
    } catch (error) {
      console.error('Failed to delete entry:', error);
      set({ error: (error as Error).message, isLoading: false });
      throw error;
    }
  },
  
  refreshEntry: async (id: string) => {
    try {
      const entry = await db.getEntry(id);
      if (entry) {
        set((state) => ({
          entries: state.entries.map((e) => (e.id === id ? entry : e)),
        }));
      }
    } catch (error) {
      console.error('Failed to refresh entry:', error);
    }
  },
  
  searchEntries: async (query: string) => {
    set({ isLoading: true, error: null });
    try {
      const entries = await db.searchEntries(query);
      set({ entries, isLoading: false });
    } catch (error) {
      console.error('Failed to search entries:', error);
      set({ error: (error as Error).message, isLoading: false });
    }
  },
  
  filterByMood: async (mood: string) => {
    set({ isLoading: true, error: null });
    try {
      const entries = await db.filterEntriesByMood(mood);
      set({ entries, isLoading: false });
    } catch (error) {
      console.error('Failed to filter entries:', error);
      set({ error: (error as Error).message, isLoading: false });
    }
  },
  
  filterByDateRange: async (start: number, end: number) => {
    set({ isLoading: true, error: null });
    try {
      const entries = await db.getEntriesInDateRange(start, end);
      set({ entries, isLoading: false });
    } catch (error) {
      console.error('Failed to filter entries:', error);
      set({ error: (error as Error).message, isLoading: false });
    }
  },
  
  clearFilter: async () => {
    await get().loadEntries();
  },
}));

