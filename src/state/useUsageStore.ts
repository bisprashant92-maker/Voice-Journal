import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { FREE_ATTEMPTS_PER_MONTH } from '../config/app';

const STORAGE_KEY = '@vibe_journal_usage';

interface UsageState {
  currentMonth: string;
  attemptsUsed: number;
  isPro: boolean;
  isLoaded: boolean;
  
  // Actions
  canRecord: () => boolean;
  registerAttempt: (durationSeconds: number) => Promise<void>;
  remainingAttempts: () => number;
  setPro: (value: boolean) => Promise<void>;
  loadUsage: () => Promise<void>;
  resetIfNewMonth: () => Promise<void>;
}

// Helper to get current month string (e.g., "2025-10")
const getCurrentMonth = (): string => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  return `${year}-${month}`;
};

export const useUsageStore = create<UsageState>((set, get) => ({
  currentMonth: getCurrentMonth(),
  attemptsUsed: 0,
  isPro: false,
  isLoaded: false,

  canRecord: () => {
    const state = get();
    
    // Pro users can always record
    if (state.isPro) {
      return true;
    }
    
    // Free users: check if they have attempts left
    return state.attemptsUsed < FREE_ATTEMPTS_PER_MONTH;
  },

  registerAttempt: async (durationSeconds: number) => {
    const state = get();
    
    // Don't count if user is Pro
    if (state.isPro) {
      return;
    }
    
    const newAttemptsUsed = state.attemptsUsed + 1;
    
    set({ attemptsUsed: newAttemptsUsed });
    
    // Persist to storage
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({
      currentMonth: state.currentMonth,
      attemptsUsed: newAttemptsUsed,
      isPro: state.isPro
    }));
  },

  remainingAttempts: () => {
    const state = get();
    
    if (state.isPro) {
      return 999; // Essentially unlimited for Pro
    }
    
    return Math.max(0, FREE_ATTEMPTS_PER_MONTH - state.attemptsUsed);
  },

  setPro: async (value: boolean) => {
    const state = get();
    
    set({ isPro: value });
    
    // Persist to storage
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({
      currentMonth: state.currentMonth,
      attemptsUsed: state.attemptsUsed,
      isPro: value
    }));
  },

  loadUsage: async () => {
    try {
      const stored = await AsyncStorage.getItem(STORAGE_KEY);
      
      if (stored) {
        const data = JSON.parse(stored);
        const currentMonth = getCurrentMonth();
        
        // Check if month has changed
        if (data.currentMonth !== currentMonth) {
          // New month - reset counters
          set({
            currentMonth,
            attemptsUsed: 0,
            isPro: data.isPro || false,
            isLoaded: true
          });
          
          // Save reset state
          await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({
            currentMonth,
            attemptsUsed: 0,
            isPro: data.isPro || false
          }));
        } else {
          // Same month - load existing data
          set({
            currentMonth: data.currentMonth,
            attemptsUsed: data.attemptsUsed || 0,
            isPro: data.isPro || false,
            isLoaded: true
          });
        }
      } else {
        // No stored data - initialize
        set({
          currentMonth: getCurrentMonth(),
          attemptsUsed: 0,
          isPro: false,
          isLoaded: true
        });
      }
    } catch (error) {
      console.error('Failed to load usage data:', error);
      set({ isLoaded: true });
    }
  },

  resetIfNewMonth: async () => {
    const state = get();
    const currentMonth = getCurrentMonth();
    
    if (state.currentMonth !== currentMonth) {
      set({
        currentMonth,
        attemptsUsed: 0
      });
      
      // Save reset state
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify({
        currentMonth,
        attemptsUsed: 0,
        isPro: state.isPro
      }));
    }
  }
}));

// Initialize usage on app start
export const initializeUsage = async () => {
  await useUsageStore.getState().loadUsage();
};

