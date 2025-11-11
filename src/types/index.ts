export type Mood = 'happy' | 'sad' | 'anxious' | 'calm' | 'excited' | 'angry' | 'neutral';

export interface AIInsights {
  summary?: string;
  topics?: string[];
  sentiment?: string;
  suggestedMood?: Mood;
  generatedAt?: number;
}

export interface Entry {
  id: string;
  createdAt: number;
  title: string;
  audioUri: string;
  duration: number; // in seconds
  transcript: string;
  ai: AIInsights;
  mood?: Mood;
  tags: string[];
}

export interface EntryInput {
  title?: string;
  audioUri: string;
  duration: number;
  transcript?: string;
  mood?: Mood;
  tags?: string[];
  aiSummary?: string;
  aiTopics?: string[];
  aiSentiment?: string;
  aiGeneratedAt?: number;
}

export interface EntryUpdate {
  title?: string;
  transcript?: string;
  ai?: AIInsights;
  mood?: Mood;
  tags?: string[];
}

export type RootStackParamList = {
  Tabs: undefined;
  Entry: { entryId: string };
  Settings: undefined;
  Paywall: undefined;
  FreeLimitReached: undefined;
  Journal: undefined;
  Home: undefined;
  Entries: undefined;
};
