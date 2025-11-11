import * as FileSystem from 'expo-file-system';
import { useUsageStore } from '../state/useUsageStore';
import { 
  FREE_MAX_DURATION_SECONDS, 
  PRO_MAX_DURATION_SECONDS,
  DEEPGRAM_CONFIG 
} from '../config/app';

// Error types for client-side handling
export const DEEPGRAM_ERRORS = {
  FREE_LIMIT_REACHED: 'FREE_LIMIT_REACHED',
  DURATION_LIMIT_REACHED: 'DURATION_LIMIT_REACHED',
  TRANSCRIPTION_FAILED: 'TRANSCRIPTION_FAILED',
  NO_API_KEY: 'NO_API_KEY'
};

export interface DeepgramResponse {
  transcript: string;
  summary?: string;
  sentiment?: string;
  topics?: string[];
  confidence?: number;
}

interface DeepgramError extends Error {
  code?: string;
}

/**
 * Transcribe audio using Deepgram's pre-recorded API
 * Includes usage checks and automatic attempt tracking
 */
export async function transcribeAudio(
  audioUri: string,
  durationSeconds: number,
  apiKey?: string
): Promise<DeepgramResponse> {
  const usageStore = useUsageStore.getState();
  
  // Check 1: User has attempts remaining
  if (!usageStore.isPro) {
    if (!usageStore.canRecord()) {
      const error: DeepgramError = new Error('You have used all your free journals for this month');
      error.code = DEEPGRAM_ERRORS.FREE_LIMIT_REACHED;
      throw error;
    }
    
    // Check 2: Duration limit for free users
    if (durationSeconds > FREE_MAX_DURATION_SECONDS) {
      const error: DeepgramError = new Error(
        `Free users can record up to ${FREE_MAX_DURATION_SECONDS / 60} minutes. Upgrade to Pro for longer recordings.`
      );
      error.code = DEEPGRAM_ERRORS.DURATION_LIMIT_REACHED;
      throw error;
    }
  } else {
    // Pro users have higher duration limit
    if (durationSeconds > PRO_MAX_DURATION_SECONDS) {
      const error: DeepgramError = new Error(
        `Maximum recording duration is ${PRO_MAX_DURATION_SECONDS / 60} minutes.`
      );
      error.code = DEEPGRAM_ERRORS.DURATION_LIMIT_REACHED;
      throw error;
    }
  }
  
  // Check 3: API key exists
  if (!apiKey) {
    const error: DeepgramError = new Error('Deepgram API key not configured');
    error.code = DEEPGRAM_ERRORS.NO_API_KEY;
    throw error;
  }
  
  try {
    console.log('📤 Sending audio to Deepgram for transcription...');
    
    // Check if file exists before reading
    try {
      const fileInfo = await FileSystem.getInfoAsync(audioUri);
      if (!fileInfo.exists) {
        throw new Error(`Audio file does not exist: ${audioUri}`);
      }
      console.log(`✅ File exists: ${audioUri}, size: ${fileInfo.size || 'unknown'}`);
    } catch (fileCheckError: any) {
      console.error('❌ File check failed:', fileCheckError);
      throw new Error(`Cannot access audio file: ${fileCheckError.message}`);
    }
    
    // Read audio file as base64
    let audioBase64: string;
    try {
      audioBase64 = await FileSystem.readAsStringAsync(audioUri, {
        encoding: FileSystem.EncodingType.Base64
      });
      console.log(`✅ Audio file read successfully, length: ${audioBase64.length}`);
    } catch (readError: any) {
      console.error('❌ Failed to read audio file:', readError);
      throw new Error(`Failed to read audio file: ${readError.message}`);
    }
    
    // Convert base64 to blob for upload
    const audioBlob = base64ToBlob(audioBase64, 'audio/m4a');
    
    // Build Deepgram API URL with parameters
    const queryParams = new URLSearchParams({
      model: DEEPGRAM_CONFIG.model,
      smart_format: DEEPGRAM_CONFIG.smart_format.toString(),
      summarize: DEEPGRAM_CONFIG.summarize,
      sentiment: DEEPGRAM_CONFIG.sentiment.toString(),
      topics: DEEPGRAM_CONFIG.topics.toString(),
      detect_language: DEEPGRAM_CONFIG.detect_language.toString()
    });
    
    const url = `https://api.deepgram.com/v1/listen?${queryParams.toString()}`;
    
    // Send to Deepgram
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Token ${apiKey}`,
        'Content-Type': 'audio/m4a'
      },
      body: audioBlob
    });
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error('Deepgram API error:', errorText);
      throw new Error(`Deepgram API error: ${response.status}`);
    }
    
    const data = await response.json();
    console.log('✅ Deepgram response received');
    
    // Parse Deepgram response
    const transcript = data.results?.channels?.[0]?.alternatives?.[0]?.transcript || '';
    const summary = data.results?.summary?.short || '';
    const sentiment = data.results?.sentiments?.segments?.[0]?.sentiment || '';
    const topics = data.results?.topics?.segments?.[0]?.topics?.map((t: any) => t.topic) || [];
    const confidence = data.results?.channels?.[0]?.alternatives?.[0]?.confidence || 0;
    
    // If transcription successful and user is not Pro, register the attempt
    if (transcript && !usageStore.isPro) {
      await usageStore.registerAttempt(durationSeconds);
      console.log('✅ Usage attempt registered');
    }
    
    return {
      transcript,
      summary: summary || undefined,
      sentiment: sentiment || undefined,
      topics: topics.length > 0 ? topics : undefined,
      confidence
    };
    
  } catch (error: any) {
    console.error('❌ Deepgram transcription failed:', error);
    
    const transcriptionError: DeepgramError = new Error(
      error.message || 'Failed to transcribe audio'
    );
    transcriptionError.code = error.code || DEEPGRAM_ERRORS.TRANSCRIPTION_FAILED;
    throw transcriptionError;
  }
}

/**
 * Helper to convert base64 to blob for upload
 */
function base64ToBlob(base64: string, mimeType: string): Blob {
  const byteCharacters = atob(base64);
  const byteNumbers = new Array(byteCharacters.length);
  
  for (let i = 0; i < byteCharacters.length; i++) {
    byteNumbers[i] = byteCharacters.charCodeAt(i);
  }
  
  const byteArray = new Uint8Array(byteNumbers);
  return new Blob([byteArray], { type: mimeType });
}

/**
 * Check if user can record before starting
 */
export function canUserRecord(): { allowed: boolean; reason?: string } {
  const usageStore = useUsageStore.getState();
  
  if (usageStore.isPro) {
    return { allowed: true };
  }
  
  if (!usageStore.canRecord()) {
    return {
      allowed: false,
      reason: 'You have used all your free journals for this month'
    };
  }
  
  return { allowed: true };
}

/**
 * Get remaining attempts for display
 */
export function getRemainingAttempts(): {
  regular: number;
  bonus: number;
  isPro: boolean;
} {
  const usageStore = useUsageStore.getState();
  
  return {
    regular: usageStore.remainingAttempts(),
    bonus: usageStore.remainingBonusAttempts(),
    isPro: usageStore.isPro
  };
}

