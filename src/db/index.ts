import * as SQLite from 'expo-sqlite';
import { Entry, EntryInput, EntryUpdate } from '../types';

const DB_NAME = 'vibejournal.db';

let db: SQLite.SQLiteDatabase | null = null;

export async function initDatabase(): Promise<void> {
  try {
    db = await SQLite.openDatabaseAsync(DB_NAME);
    
    // Create tables
    await db.execAsync(`
      PRAGMA journal_mode = WAL;
      
      CREATE TABLE IF NOT EXISTS entries (
        id TEXT PRIMARY KEY NOT NULL,
        created_at INTEGER NOT NULL,
        title TEXT NOT NULL,
        audio_uri TEXT NOT NULL,
        duration INTEGER NOT NULL,
        transcript TEXT DEFAULT '',
        mood TEXT,
        tags TEXT DEFAULT '[]',
        ai_summary TEXT,
        ai_topics TEXT DEFAULT '[]',
        ai_sentiment TEXT,
        ai_generated_at INTEGER
      );
      
      CREATE INDEX IF NOT EXISTS idx_created_at ON entries(created_at DESC);
      CREATE INDEX IF NOT EXISTS idx_mood ON entries(mood);
    `);
    
    console.log('SQLite database initialized successfully');
  } catch (error) {
    console.error('Failed to initialize database:', error);
    throw error;
  }
}

function rowToEntry(row: any): Entry {
  return {
    id: row.id,
    createdAt: row.created_at,
    title: row.title,
    audioUri: row.audio_uri,
    duration: row.duration,
    transcript: row.transcript || '',
    mood: row.mood,
    tags: JSON.parse(row.tags || '[]'),
    ai: {
      summary: row.ai_summary,
      topics: JSON.parse(row.ai_topics || '[]'),
      sentiment: row.ai_sentiment,
      generatedAt: row.ai_generated_at,
    },
  };
}

export async function insertEntry(input: EntryInput): Promise<Entry> {
  if (!db) throw new Error('Database not initialized');
  
  const id = `entry_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  const createdAt = Date.now();
  
  // Format default title: "Monday, October 29, 2025 at 3:45 PM"
  const defaultTitle = new Date(createdAt).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true
  });
  
  await db.runAsync(
    `INSERT INTO entries (id, created_at, title, audio_uri, duration, transcript, mood, tags, ai_summary, ai_topics, ai_sentiment, ai_generated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      id,
      createdAt,
      input.title || defaultTitle,
      input.audioUri,
      input.duration,
      input.transcript || '',
      input.mood || null,
      JSON.stringify(input.tags || []),
      input.aiSummary || null,
      JSON.stringify(input.aiTopics || []),
      input.aiSentiment || null,
      input.aiGeneratedAt || null,
    ]
  );
  
  const row = await db.getFirstAsync('SELECT * FROM entries WHERE id = ?', [id]);
  return rowToEntry(row);
}

export async function updateEntry(id: string, update: EntryUpdate): Promise<Entry | null> {
  if (!db) throw new Error('Database not initialized');
  
  const setClauses: string[] = [];
  const values: any[] = [];
  
  if (update.title !== undefined) {
    setClauses.push('title = ?');
    values.push(update.title);
  }
  if (update.transcript !== undefined) {
    setClauses.push('transcript = ?');
    values.push(update.transcript);
  }
  if (update.mood !== undefined) {
    setClauses.push('mood = ?');
    values.push(update.mood);
  }
  if (update.tags !== undefined) {
    setClauses.push('tags = ?');
    values.push(JSON.stringify(update.tags));
  }
  if (update.ai !== undefined) {
    if (update.ai.summary !== undefined) {
      setClauses.push('ai_summary = ?');
      values.push(update.ai.summary);
    }
    if (update.ai.topics !== undefined) {
      setClauses.push('ai_topics = ?');
      values.push(JSON.stringify(update.ai.topics));
    }
    if (update.ai.sentiment !== undefined) {
      setClauses.push('ai_sentiment = ?');
      values.push(update.ai.sentiment);
    }
    if (update.ai.generatedAt !== undefined) {
      setClauses.push('ai_generated_at = ?');
      values.push(update.ai.generatedAt);
    }
  }
  
  if (setClauses.length === 0) return null;
  
  values.push(id);
  await db.runAsync(
    `UPDATE entries SET ${setClauses.join(', ')} WHERE id = ?`,
    values
  );
  
  const row = await db.getFirstAsync('SELECT * FROM entries WHERE id = ?', [id]);
  return row ? rowToEntry(row) : null;
}

export async function getEntry(id: string): Promise<Entry | null> {
  if (!db) throw new Error('Database not initialized');
  
  const row = await db.getFirstAsync('SELECT * FROM entries WHERE id = ?', [id]);
  return row ? rowToEntry(row) : null;
}

export async function listEntries(limit: number = 100, offset: number = 0): Promise<Entry[]> {
  if (!db) throw new Error('Database not initialized');
  
  const rows = await db.getAllAsync(
    'SELECT * FROM entries ORDER BY created_at DESC LIMIT ? OFFSET ?',
    [limit, offset]
  );
  
  return rows.map(rowToEntry);
}

export async function searchEntries(query: string): Promise<Entry[]> {
  if (!db) throw new Error('Database not initialized');
  
  const searchPattern = `%${query}%`;
  const rows = await db.getAllAsync(
    `SELECT * FROM entries 
     WHERE title LIKE ? OR transcript LIKE ? OR tags LIKE ?
     ORDER BY created_at DESC`,
    [searchPattern, searchPattern, searchPattern]
  );
  
  return rows.map(rowToEntry);
}

export async function filterEntriesByMood(mood: string): Promise<Entry[]> {
  if (!db) throw new Error('Database not initialized');
  
  const rows = await db.getAllAsync(
    'SELECT * FROM entries WHERE mood = ? ORDER BY created_at DESC',
    [mood]
  );
  
  return rows.map(rowToEntry);
}

export async function getEntriesInDateRange(startDate: number, endDate: number): Promise<Entry[]> {
  if (!db) throw new Error('Database not initialized');
  
  const rows = await db.getAllAsync(
    'SELECT * FROM entries WHERE created_at >= ? AND created_at <= ? ORDER BY created_at DESC',
    [startDate, endDate]
  );
  
  return rows.map(rowToEntry);
}

export async function deleteEntry(id: string): Promise<void> {
  if (!db) throw new Error('Database not initialized');
  
  await db.runAsync('DELETE FROM entries WHERE id = ?', [id]);
}

export async function getTotalDuration(): Promise<number> {
  if (!db) throw new Error('Database not initialized');
  
  const result = await db.getFirstAsync<{ total: number | null }>('SELECT SUM(duration) as total FROM entries');
  return result?.total || 0;
}

export async function getEntriesCount(): Promise<number> {
  if (!db) throw new Error('Database not initialized');
  
  const result = await db.getFirstAsync<{ count: number }>('SELECT COUNT(*) as count FROM entries');
  return result?.count || 0;
}

