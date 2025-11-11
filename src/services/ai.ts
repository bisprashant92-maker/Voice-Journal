import Constants from 'expo-constants';
import { AIInsights, Mood } from '../types';
import * as FileSystem from 'expo-file-system/legacy';

const DEEPGRAM_API_KEY = Constants.expoConfig?.extra?.deepgramApiKey || 
                         process.env.EXPO_PUBLIC_DEEPGRAM_KEY || 
                         '762d8b8c1d00eeab85e55efa031cab0cd0586b55';
const DEEPGRAM_API_URL = 'https://api.deepgram.com/v1/listen';

// Log API key configuration status (without exposing the actual key)
console.log('🔑 Deepgram API Key loaded:', DEEPGRAM_API_KEY ? 'Yes' : 'No');
console.log('🔑 Deepgram API Key source:', Constants.expoConfig?.extra?.deepgramApiKey ? 'app.json' : 
                                           process.env.EXPO_PUBLIC_DEEPGRAM_KEY ? 'environment variable' : 
                                           'hardcoded fallback');
console.log('🔑 Deepgram API Key (first 15 chars):', DEEPGRAM_API_KEY ? DEEPGRAM_API_KEY.substring(0, 15) + '...' : 'NOT LOADED');

/**
 * Analyze transcript and generate insights using local processing
 * Uses simple keyword analysis for insights
 */
export async function analyzeTranscript(transcript: string): Promise<AIInsights> {
  console.log('📊 Analyzing transcript with local processing...');
  
  try {
    return getLocalInsights(transcript);
  } catch (error) {
    console.error('Failed to analyze transcript:', error);
    return getLocalInsights(transcript);
  }
}

/**
 * Transcribe audio file to text using speech recognition API
 */
export async function transcribeAudioWithDeepgram(audioUri: string): Promise<string> {
  console.log('🎤 Starting audio transcription...');
  
  if (!DEEPGRAM_API_KEY || DEEPGRAM_API_KEY === 'your_deepgram_api_key_here') {
    console.warn('Transcription API key not configured, returning mock transcript');
    return 'This is a mock transcript. Please configure your transcription API key for real transcription.';
  }
  
  // Timeout controller for fetch request (60 seconds)
  const timeoutController = new AbortController();
  const timeoutId = setTimeout(() => timeoutController.abort(), 60000);
  
  try {
    console.log('📁 Checking audio file:', audioUri);
    
    // Check if file exists before reading
    let fileInfo;
    try {
      fileInfo = await FileSystem.getInfoAsync(audioUri);
      console.log('📁 File info:', JSON.stringify(fileInfo, null, 2));
      if (!fileInfo.exists) {
        throw new Error(`Audio file does not exist: ${audioUri}`);
      }
      if (fileInfo.size && fileInfo.size > 25 * 1024 * 1024) { // 25MB limit
        console.warn('⚠️ Large audio file detected:', fileInfo.size, 'bytes');
      }
    } catch (fileCheckError: any) {
      console.error('❌ File check failed:', fileCheckError);
      throw new Error(`Cannot access audio file: ${fileCheckError.message}`);
    }
    
    // Read audio file as base64
    let audioBase64: string;
    try {
      console.log('📖 Reading audio file...');
      const startRead = Date.now();
      audioBase64 = await FileSystem.readAsStringAsync(audioUri, {
        encoding: FileSystem.EncodingType.Base64,
      });
      const readTime = Date.now() - startRead;
      console.log(`✅ Audio file read successfully in ${readTime}ms, length: ${audioBase64.length}`);
    } catch (readError: any) {
      console.error('❌ Failed to read audio file:', readError);
      throw new Error(`Failed to read audio file: ${readError.message}`);
    }
    
    // Convert base64 to binary buffer for speech recognition API
    console.log('📤 Converting audio to binary format...');
    const startConvert = Date.now();
    const binaryString = atob(audioBase64);
    const bytes = new Uint8Array(binaryString.length);
    for (let i = 0; i < binaryString.length; i++) {
      bytes[i] = binaryString.charCodeAt(i);
    }
    const convertTime = Date.now() - startConvert;
    console.log(`✅ Audio converted in ${convertTime}ms`);
    
    // Optimized API parameters for faster transcription
    // Using nova-2 model (fast and accurate), minimal features for speed
    const apiUrl = `${DEEPGRAM_API_URL}?model=nova-2&smart_format=true&punctuate=true&diarize=false`;
    console.log('📤 Sending audio to Deepgram API...', new Date().toISOString());
    
    // Verify API key is present before making request
    if (!DEEPGRAM_API_KEY || DEEPGRAM_API_KEY.length < 10) {
      console.error('❌ Invalid API key detected:', DEEPGRAM_API_KEY ? 'Too short' : 'Missing');
      throw new Error('Invalid Deepgram API key configuration');
    }
    
    console.log('🔑 Using API key (first 10 chars):', DEEPGRAM_API_KEY.substring(0, 10) + '...');
    
    const fetchStart = Date.now();
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Token ${DEEPGRAM_API_KEY}`,
        'Content-Type': 'audio/m4a', // Changed from mp4 to m4a for better compatibility
      },
      body: bytes,
      signal: timeoutController.signal,
    });
    
    clearTimeout(timeoutId);
    const fetchTime = Date.now() - fetchStart;
    console.log(`✅ API response received in ${fetchTime}ms, status: ${response.status}`);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error('❌ Transcription API error:', response.status, errorText);
      
      // Provide specific error messages based on status codes
      if (response.status === 401 || response.status === 403) {
        throw new Error(`Authentication failed: Invalid API key or insufficient permissions (${response.status})`);
      } else if (response.status === 400) {
        throw new Error(`Bad request: ${errorText || 'Invalid audio format or parameters'}`);
      } else if (response.status === 413) {
        throw new Error('Audio file too large. Please record a shorter entry.');
      } else if (response.status >= 500) {
        throw new Error(`Deepgram server error: ${response.statusText}. Please try again.`);
      }
      
      throw new Error(`Transcription API error: ${response.status} - ${response.statusText}`);
    }
    
    const parseStart = Date.now();
    const data = await response.json();
    const parseTime = Date.now() - parseStart;
    console.log(`✅ Response parsed in ${parseTime}ms`);
    
    const transcript = data.results?.channels?.[0]?.alternatives?.[0]?.transcript;
    
    if (!transcript || transcript.trim().length === 0) {
      console.warn('⚠️ Empty transcript returned from API');
      throw new Error('No transcript returned from transcription service');
    }
    
    console.log(`✅ Transcription complete in ${Date.now() - fetchStart}ms:`, transcript.substring(0, 100) + '...');
    return transcript.trim();
  } catch (error: any) {
    clearTimeout(timeoutId);
    
    if (error.name === 'AbortError') {
      console.error('❌ Transcription request timed out after 60 seconds');
      return 'Transcription timed out. Please try with a shorter recording or check your internet connection.';
    }
    
    console.error('❌ Failed to transcribe audio:', error);
    console.error('Error details:', {
      message: error.message,
      stack: error.stack,
    });
    
    // Provide more specific error messages
    if (error.message.includes('network') || error.message.includes('fetch')) {
      return 'Network error. Please check your internet connection and try again.';
    }
    
    if (error.message.includes('API key') || error.message.includes('401') || error.message.includes('403')) {
      return 'API authentication failed. Please check your Deepgram API key configuration.';
    }
    
    return `Unable to transcribe audio: ${error.message}. Please check your internet connection and API settings.`;
  }
}

/**
 * Map sentiment to mood emoji
 */
function sentimentToMood(sentiment: string): Mood {
  const moodMap: Record<string, Mood> = {
    'excited': 'excited',
    'positive': 'happy',
    'anxious': 'anxious',
    'negative': 'sad',
    'neutral': 'calm',
  };
  
  return moodMap[sentiment] || 'neutral';
}

/**
 * Extract main points from sentences, focusing on content not topics
 */
function extractMainPoints(sentences: string[], maxLength: number): string[] {
  const points: string[] = [];
  
  for (const sentence of sentences) {
    const trimmed = sentence.trim();
    if (!trimmed || trimmed.length < 10) continue;
    
    // Remove generic topic words to focus on specific content
    const cleaned = cleanedSentence(trimmed);
    if (cleaned.length < 10) continue;
    
    const point = cleaned.length > maxLength 
      ? cleaned.substring(0, maxLength - 3) + '...'
      : cleaned;
    
    if (point.length > 0) {
      points.push(`• ${point}`);
    }
    
    // Limit to 3 points max
    if (points.length >= 3) break;
  }
  
  return points;
}

/**
 * Clean sentence by removing generic topic words and focusing on specific content
 */
function cleanedSentence(sentence: string): string {
  // Remove common generic phrases that don't add value
  const genericPhrases = [
    /\btoday\b/gi,
    /\bI feel\b/gi,
    /\bI'm feeling\b/gi,
    /\bI was\b/gi,
    /\bI am\b/gi,
    /\bthought about\b/gi,
    /\breflecting on\b/gi,
    /\bwhen I\b/gi,
  ];
  
  let cleaned = sentence;
  for (const pattern of genericPhrases) {
    cleaned = cleaned.replace(pattern, '').trim();
  }
  
  // Remove multiple spaces
  cleaned = cleaned.replace(/\s+/g, ' ').trim();
  
  return cleaned;
}

/**
 * Extract key discussion points from longer entries
 * Focuses on what was discussed, not just topics
 */
function extractKeyDiscussionPoints(sentences: string[], topics: string[], wordCount: number): string[] {
  const points: string[] = [];
  
  // Analyze sentences to find the most important discussion points
  const importantSentences: { text: string; importance: number }[] = [];
  
  for (const sentence of sentences) {
    const trimmed = sentence.trim();
    if (trimmed.length < 15) continue;
    
    // Calculate importance based on content density and keywords
    let importance = 0;
    
    // Longer sentences often have more detail
    if (trimmed.length > 60) importance += 2;
    if (trimmed.length > 100) importance += 3;
    
    // Sentences with numbers, dates, or specific details are important
    if (/\d+/.test(trimmed)) importance += 2;
    if (/yesterday|tomorrow|last week|next week|today at/.test(trimmed.toLowerCase())) importance += 2;
    
    // Sentences mentioning specific people, places, or actions
    if (/[A-Z][a-z]+ (said|told|asked|did|went)/.test(trimmed)) importance += 3;
    
    // Avoid generic "topic" sentences
    const cleaned = cleanedSentence(trimmed);
    if (cleaned.length < 15) continue;
    
    importantSentences.push({
      text: cleaned,
      importance
    });
  }
  
  // Sort by importance and take top 3-5
  importantSentences.sort((a, b) => b.importance - a.importance);
  
  // First sentence gets priority (context)
  if (sentences.length > 0) {
    const firstCleaned = cleanedSentence(sentences[0].trim());
    if (firstCleaned.length >= 15) {
      const point = firstCleaned.length > 90 
        ? firstCleaned.substring(0, 87) + '...'
        : firstCleaned;
      points.push(`• ${point}`);
    }
  }
  
  // Add most important discussion points (but avoid duplicates)
  const addedTexts = new Set<string>();
  for (const item of importantSentences) {
    if (points.length >= 4) break; // Max 4 points total
    
    const text = item.text;
    // Skip if too similar to already added point
    const isDuplicate = Array.from(addedTexts).some(existing => 
      text.includes(existing.substring(0, 20)) || existing.includes(text.substring(0, 20))
    );
    
    if (!isDuplicate && text.length >= 15) {
      const point = text.length > 90 ? text.substring(0, 87) + '...' : text;
      points.push(`• ${point}`);
      addedTexts.add(text.substring(0, 30)); // Track first 30 chars to detect duplicates
    }
  }
  
  return points;
}

/**
 * Generate insights from transcript using advanced local keyword analysis
 */
function getLocalInsights(transcript: string): AIInsights {
  console.log('🔍 Analyzing transcript (length: ' + transcript.length + ' chars)');
  
  const wordCount = transcript.split(/\s+/).length;
  const lowerTranscript = transcript.toLowerCase();
  const sentences = transcript.split(/[.!?]+/).filter(s => s.trim().length > 0);
  const topics: string[] = [];
  
  // Enhanced keyword categories for better topic detection
  const topicKeywords = {
    work: ['work', 'job', 'career', 'project', 'meeting', 'boss', 'colleague', 'office', 'deadline', 'business', 'task', 'assignment'],
    family: ['family', 'mom', 'dad', 'parent', 'child', 'kid', 'sibling', 'brother', 'sister', 'relative', 'mother', 'father'],
    health: ['health', 'exercise', 'workout', 'fitness', 'sick', 'doctor', 'medical', 'wellness', 'diet', 'energy', 'tired'],
    relationships: ['friend', 'boyfriend', 'girlfriend', 'partner', 'spouse', 'relationship', 'date', 'love', 'friendship'],
    emotions: ['feel', 'feeling', 'felt', 'emotion', 'mood'],
    goals: ['goal', 'plan', 'future', 'dream', 'aspiration', 'achieve', 'success', 'improve', 'want', 'hope'],
    hobbies: ['hobby', 'reading', 'music', 'art', 'sport', 'game', 'travel', 'cooking', 'walk', 'park'],
    mindfulness: ['meditation', 'reflection', 'mindful', 'peace', 'calm', 'relax', 'breathe', 'reflect', 'think', 'thought'],
  };
  
  // Detect topics based on keyword presence
  Object.entries(topicKeywords).forEach(([topic, keywords]) => {
    if (keywords.some(keyword => lowerTranscript.includes(keyword))) {
      topics.push(topic);
    }
  });
  
  // Sentiment analysis with more nuanced detection
  let sentiment = 'neutral';
  const positiveWords = ['great', 'happy', 'excited', 'wonderful', 'amazing', 'love', 'joy', 'fantastic', 'excellent', 'grateful', 'proud', 'blessed', 'good', 'better', 'best', 'awesome', 'perfect', 'beautiful'];
  const negativeWords = ['sad', 'difficult', 'hard', 'stressed', 'worried', 'bad', 'terrible', 'awful', 'depressed', 'angry', 'frustrated', 'upset', 'disappointed', 'unhappy'];
  const anxiousWords = ['anxious', 'nervous', 'worried', 'uncertain', 'concerned', 'afraid', 'scary', 'fear'];
  const excitedWords = ['excited', 'thrilled', 'pumped', 'eager', 'enthusiastic', 'can\'t wait', 'looking forward'];
  
  const positiveCount = positiveWords.filter(word => lowerTranscript.includes(word)).length;
  const negativeCount = negativeWords.filter(word => lowerTranscript.includes(word)).length;
  const anxiousCount = anxiousWords.filter(word => lowerTranscript.includes(word)).length;
  const excitedCount = excitedWords.filter(word => lowerTranscript.includes(word)).length;
  
  console.log('Sentiment scores - Positive:', positiveCount, 'Negative:', negativeCount, 'Anxious:', anxiousCount, 'Excited:', excitedCount);
  
  if (excitedCount > 0 && excitedCount >= positiveCount / 2) {
    sentiment = 'excited';
  } else if (anxiousCount > 0 && anxiousCount >= negativeCount / 2) {
    sentiment = 'anxious';
  } else if (positiveCount > negativeCount && positiveCount > 0) {
    sentiment = 'positive';
  } else if (negativeCount > positiveCount && negativeCount > 0) {
    sentiment = 'negative';
  }
  
  // Generate AI-powered point-wise insights based on actual content
  let summary = '';
  
  const bulletPoints: string[] = [];
  
  if (wordCount < 15) {
    // Very short entry - minimal insights
    bulletPoints.push(`• Brief ${wordCount}-word entry`);
    bulletPoints.push(`• Overall ${sentiment} sentiment`);
  } else if (wordCount < 50) {
    // Short entry - highlight main message
    const mainMessage = extractMainPoints(sentences.slice(0, 3), 80);
    if (mainMessage.length > 0) {
      bulletPoints.push(...mainMessage);
    }
    bulletPoints.push(`• Tone: ${sentiment}`);
  } else {
    // Longer entry - extract key discussion points
    const keyPoints = extractKeyDiscussionPoints(sentences, topics, wordCount);
    bulletPoints.push(...keyPoints);
    bulletPoints.push(`• Overall mood: ${sentiment}`);
  }
  
  summary = bulletPoints.join('\n');
  
  // Map sentiment to suggested mood
  const suggestedMood = sentimentToMood(sentiment);
  
  console.log('✅ Generated summary:', summary);
  console.log('✅ Detected topics:', topics);
  console.log('✅ Sentiment:', sentiment);
  console.log('✅ Suggested mood:', suggestedMood);
  
  return {
    summary,
    topics: topics.slice(0, 5),
    sentiment,
    suggestedMood,
    generatedAt: Date.now(),
  };
}

// Backward compatibility exports (deprecated - use Deepgram instead)
export const summarizeWithGemini = analyzeTranscript; // Deprecated: Use analyzeTranscript
export const summarizeWithGrok = analyzeTranscript; // Deprecated: Use analyzeTranscript
export const transcribeAudioWithGemini = transcribeAudioWithDeepgram; // Deprecated: Use transcribeAudioWithDeepgram
export const transcribeAudioWithGrok = transcribeAudioWithDeepgram; // Deprecated: Use transcribeAudioWithDeepgram
