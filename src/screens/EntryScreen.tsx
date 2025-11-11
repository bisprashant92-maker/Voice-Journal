import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  useColorScheme,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { Audio } from 'expo-av';
import { useEntries } from '../store/useEntries';
import { analyzeTranscript } from '../services/ai';
import { MoodChip } from '../components/MoodChip';
import { TagChip } from '../components/TagChip';
import { SafeLinearGradient } from '../components/SafeLinearGradient';
import { PressableButton } from '../components/PressableButton';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../constants/theme';
import { Mood } from '../types';

export function EntryScreen() {
  const route = useRoute();
  const navigation = useNavigation();
  // Use system color scheme
  // FIXED LIGHT THEME - Always use light theme
  const colorScheme = 'light';
  const colors = Colors[colorScheme];
  const { entries, updateEntry } = useEntries();
  
  const entryId = (route.params as any)?.entryId;
  const entry = entries.find((e) => e.id === entryId);
  
  const [sound, setSound] = useState<Audio.Sound | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [position, setPosition] = useState(0);
  const [title, setTitle] = useState(entry?.title || '');
  const [transcript, setTranscript] = useState(entry?.transcript || '');
  const [isGenerating, setIsGenerating] = useState(false);
  const [newTag, setNewTag] = useState('');
  
  useEffect(() => {
    if (entry) {
      setTitle(entry.title);
      setTranscript(entry.transcript);
    }
  }, [entry]);
  
  useEffect(() => {
    return () => {
      if (sound) {
        sound.unloadAsync().catch(console.error);
      }
    };
  }, [sound]);
  
  // Poll playback status for progress
  useEffect(() => {
    if (!sound || !isPlaying) return;
    
    const interval = setInterval(async () => {
      try {
        const status = await sound.getStatusAsync();
        if (status.isLoaded) {
          setPosition(status.positionMillis / 1000);
          if (status.didJustFinish) {
            setIsPlaying(false);
            setPosition(0);
          }
        }
      } catch (error) {
        // Ignore errors while checking status
      }
    }, 100);
    
    return () => clearInterval(interval);
  }, [sound, isPlaying]);
  
  if (!entry) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Text style={[styles.errorText, { color: colors.error }]}>Entry not found</Text>
      </View>
    );
  }
  
  const playPauseAudio = async () => {
    try {
      if (sound) {
        if (isPlaying) {
          await sound.pauseAsync();
          setIsPlaying(false);
        } else {
          await sound.playAsync();
          setIsPlaying(true);
        }
      } else {
        console.log('Audio URI:', entry.audioUri);
        
        // Set audio mode for playback
        await Audio.setAudioModeAsync({
          allowsRecordingIOS: false,
          playsInSilentModeIOS: true,
          staysActiveInBackground: false,
        });
        
        const { sound: newSound } = await Audio.Sound.createAsync(
          { uri: entry.audioUri },
          { shouldPlay: true }
        );
        
        setSound(newSound);
        setIsPlaying(true);
      }
    } catch (error: any) {
      console.error('Failed to play audio:', error);
      Alert.alert('Error', `Failed to play audio: ${error.message || 'Unknown error'}`);
    }
  };
  
  const saveTitle = async () => {
    try {
      await updateEntry(entry.id, { title });
      Alert.alert('Success', 'Title saved');
    } catch (error) {
      console.error('Failed to save title:', error);
      Alert.alert('Error', 'Failed to save title');
    }
  };
  
  const saveTranscript = async () => {
    try {
      await updateEntry(entry.id, { transcript });
      Alert.alert('Success', 'Transcript saved');
    } catch (error) {
      console.error('Failed to save transcript:', error);
      Alert.alert('Error', 'Failed to save transcript');
    }
  };
  
  const generateInsights = async () => {
    if (!transcript.trim()) {
      Alert.alert('No Transcript', 'Please add a transcript first');
      return;
    }
    
    setIsGenerating(true);
    try {
      const insights = await analyzeTranscript(transcript);
      await updateEntry(entry.id, { ai: insights });
      Alert.alert('Success', 'Insights generated!');
    } catch (error) {
      console.error('Failed to generate insights:', error);
      Alert.alert('Error', 'Failed to generate insights');
    } finally {
      setIsGenerating(false);
    }
  };
  
  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString([], { 
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };
  
  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };
  
  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        {/* Header */}
        <Text style={[styles.date, { color: colors.textSecondary }]}>
          {formatDate(entry.createdAt)}
        </Text>
        
        {/* Editable Title */}
        <View style={styles.titleSection}>
          <TextInput
            style={[styles.titleInput, { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]}
            value={title}
            onChangeText={setTitle}
            placeholder="Add a title..."
            placeholderTextColor={colors.textSecondary}
            multiline
          />
          {title !== entry.title && (
            <TouchableOpacity
              style={[styles.saveTitleButton, { backgroundColor: colors.primary }]}
              onPress={saveTitle}
            >
              <Text style={[styles.buttonText, { color: '#fff' }]}>Save Title</Text>
            </TouchableOpacity>
          )}
        </View>
        
        {/* Audio Player */}
        <View style={[styles.playerCard, { backgroundColor: colors.surface }, Shadows.md]}>
          <TouchableOpacity
            style={[styles.playButton, { backgroundColor: colors.accent }]}
            onPress={playPauseAudio}
          >
            <Text style={styles.playIcon}>{isPlaying ? '⏸️' : '▶️'}</Text>
          </TouchableOpacity>
          
          <View style={styles.playerInfo}>
            <Text style={[styles.playerTime, { color: colors.text }]}>
              {formatDuration(Math.floor(position))} / {formatDuration(entry.duration)}
            </Text>
            <View style={[styles.progressBar, { backgroundColor: colors.border }]}>
              <View
                style={[
                  styles.progress,
                  { backgroundColor: colors.accent, width: `${(position / entry.duration) * 100}%` },
                ]}
              />
            </View>
          </View>
        </View>
        
        {/* Transcript */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Transcript</Text>
          <TextInput
            style={[styles.transcriptInput, { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]}
            value={transcript}
            onChangeText={setTranscript}
            multiline
            placeholder="Add transcript here..."
            placeholderTextColor={colors.textSecondary}
            textAlignVertical="top"
          />
          {transcript !== entry.transcript && (
            <PressableButton
              style={[styles.saveButton, { backgroundColor: colors.primary }, Shadows.button]}
              onPress={saveTranscript}
            >
              <SafeLinearGradient
                colors={['rgba(255, 255, 255, 0.15)', 'rgba(0, 0, 0, 0.1)']}
                start={{ x: 0, y: 0 }}
                end={{ x: 0, y: 1 }}
                style={StyleSheet.absoluteFill}
                fallbackColor="transparent"
              />
              <Text style={[styles.buttonText, { color: '#fff' }]}>Save Transcript</Text>
            </PressableButton>
          )}
        </View>
        
        {/* AI Insights */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>AI Insights</Text>
            <PressableButton
              style={[styles.generateButton, { backgroundColor: colors.accent }, Shadows.button]}
              onPress={generateInsights}
              disabled={isGenerating}
            >
              <SafeLinearGradient
                colors={['rgba(255, 255, 255, 0.25)', 'rgba(0, 0, 0, 0.08)']}
                start={{ x: 0, y: 0 }}
                end={{ x: 0, y: 1 }}
                style={StyleSheet.absoluteFill}
                fallbackColor="transparent"
              />
              {isGenerating ? (
                <ActivityIndicator color="#fff" size="small" />
              ) : (
                <Text style={[styles.buttonText, { color: '#fff' }]}>Generate</Text>
              )}
            </PressableButton>
          </View>
          
          {entry.ai.summary ? (
            <View style={[styles.insightsCard, { backgroundColor: colors.surface }, Shadows.sm]}>
              <Text style={[styles.insightLabel, { color: colors.textSecondary }]}>Summary</Text>
              <Text style={[styles.insightText, { color: colors.text }]}>{entry.ai.summary}</Text>
              
              {entry.ai.topics && entry.ai.topics.length > 0 && (
                <>
                  <Text style={[styles.insightLabel, { color: colors.textSecondary, marginTop: Spacing.md }]}>
                    Topics
                  </Text>
                  <View style={styles.chipContainer}>
                    {entry.ai.topics.map((topic, index) => (
                      <TagChip key={index} tag={topic} colorScheme={colorScheme} />
                    ))}
                  </View>
                </>
              )}
              
              {entry.ai.sentiment && (
                <>
                  <Text style={[styles.insightLabel, { color: colors.textSecondary, marginTop: Spacing.md }]}>
                    Sentiment
                  </Text>
                  <Text style={[styles.insightText, { color: colors.text }]}>{entry.ai.sentiment}</Text>
                </>
              )}
            </View>
          ) : (
            <Text style={[styles.noInsights, { color: colors.textSecondary }]}>
              No insights yet. Tap "Generate" to analyze this entry.
            </Text>
          )}
        </View>
        
        {/* Mood & Tags */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Mood</Text>
          <Text style={[styles.helperText, { color: colors.textSecondary }]}>
            Auto-assigned based on sentiment. Tap to change or remove.
          </Text>
          <View style={styles.moodSelector}>
            {(['happy', 'sad', 'anxious', 'calm', 'excited', 'angry', 'neutral'] as Mood[]).map((moodOption) => (
              <TouchableOpacity
                key={moodOption}
                style={[
                  styles.moodOption,
                  { backgroundColor: entry.mood === moodOption ? colors.accent : colors.surface },
                  { borderColor: colors.border },
                ]}
                onPress={async () => {
                  // Toggle mood: if same mood is tapped, remove it; otherwise set new mood
                  const newMood = entry.mood === moodOption ? undefined : moodOption;
                  try {
                    await updateEntry(entry.id, { mood: newMood });
                  } catch (error) {
                    console.error('Failed to update mood:', error);
                    Alert.alert('Error', 'Failed to update mood');
                  }
                }}
              >
                <Text style={styles.moodEmoji}>
                  {moodOption === 'happy' && '😊'}
                  {moodOption === 'sad' && '😢'}
                  {moodOption === 'anxious' && '😰'}
                  {moodOption === 'calm' && '😌'}
                  {moodOption === 'excited' && '🤩'}
                  {moodOption === 'angry' && '😠'}
                  {moodOption === 'neutral' && '😐'}
                </Text>
                <Text style={[
                  styles.moodLabel,
                  { color: entry.mood === moodOption ? '#fff' : colors.text }
                ]}>
                  {moodOption}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          
          <View style={styles.section}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>Tags</Text>
            <View style={styles.chipContainer}>
              {entry.tags.map((tag, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={async () => {
                    // Remove tag when tapped
                    const newTags = entry.tags.filter((t, i) => i !== index);
                    try {
                      await updateEntry(entry.id, { tags: newTags });
                    } catch (error) {
                      console.error('Failed to remove tag:', error);
                      Alert.alert('Error', 'Failed to remove tag');
                    }
                  }}
                >
                  <TagChip tag={tag} colorScheme={colorScheme} />
                </TouchableOpacity>
              ))}
            </View>
            {entry.tags.length === 0 && (
              <Text style={[styles.noInsights, { color: colors.textSecondary }]}>
                No tags set. Add tags below.
              </Text>
            )}
            <View style={styles.addTagContainer}>
              <TextInput
                style={[styles.tagInput, { backgroundColor: colors.surface, color: colors.text, borderColor: colors.border }]}
                value={newTag}
                onChangeText={setNewTag}
                placeholder="Add a tag..."
                placeholderTextColor={colors.textSecondary}
                onSubmitEditing={async () => {
                  if (newTag.trim()) {
                    const trimmedTag = newTag.trim();
                    // Check if tag already exists
                    if (entry.tags.includes(trimmedTag)) {
                      Alert.alert('Tag Exists', 'This tag already exists');
                      setNewTag('');
                      return;
                    }
                    try {
                      await updateEntry(entry.id, { tags: [...entry.tags, trimmedTag] });
                      setNewTag('');
                    } catch (error) {
                      console.error('Failed to add tag:', error);
                      Alert.alert('Error', 'Failed to add tag');
                    }
                  }
                }}
              />
              <TouchableOpacity
                style={[styles.addTagButton, { backgroundColor: colors.accent }]}
                onPress={async () => {
                  if (newTag.trim()) {
                    const trimmedTag = newTag.trim();
                    // Check if tag already exists
                    if (entry.tags.includes(trimmedTag)) {
                      Alert.alert('Tag Exists', 'This tag already exists');
                      setNewTag('');
                      return;
                    }
                    try {
                      await updateEntry(entry.id, { tags: [...entry.tags, trimmedTag] });
                      setNewTag('');
                    } catch (error) {
                      console.error('Failed to add tag:', error);
                      Alert.alert('Error', 'Failed to add tag');
                    }
                  }
                }}
              >
                <Text style={[styles.addTagButtonText, { color: '#fff' }]}>Add</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: Spacing.md,
    paddingBottom: Spacing.xxl,
  },
  date: {
    ...Typography.bodySmall,
    marginBottom: Spacing.md,
  },
  titleSection: {
    marginBottom: Spacing.lg,
  },
  titleInput: {
    ...Typography.h2,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    fontWeight: '600',
    minHeight: 60,
  },
  saveTitleButton: {
    marginTop: Spacing.sm,
    padding: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    alignSelf: 'flex-start',
  },
  playerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.lg,
  },
  playButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  playIcon: {
    fontSize: 24,
  },
  playerInfo: {
    flex: 1,
  },
  playerTime: {
    ...Typography.bodySmall,
    marginBottom: Spacing.xs,
  },
  progressBar: {
    height: 4,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progress: {
    height: '100%',
  },
  section: {
    marginBottom: Spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    ...Typography.h3,
    marginBottom: Spacing.md,
  },
  transcriptInput: {
    minHeight: 150,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    ...Typography.body,
  },
  saveButton: {
    marginTop: Spacing.md,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  generateButton: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    minWidth: 100,
    alignItems: 'center',
  },
  buttonText: {
    ...Typography.button,
  },
  insightsCard: {
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
  },
  insightLabel: {
    ...Typography.caption,
    fontWeight: '600',
    textTransform: 'uppercase',
    marginBottom: Spacing.xs,
  },
  insightText: {
    ...Typography.body,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
  },
  noInsights: {
    ...Typography.bodySmall,
    fontStyle: 'italic',
  },
  errorText: {
    ...Typography.h3,
    textAlign: 'center',
    marginTop: Spacing.xxl,
  },
  helperText: {
    ...Typography.caption,
    marginBottom: Spacing.md,
  },
  moodSelector: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  moodOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    gap: Spacing.xs,
  },
  moodEmoji: {
    fontSize: 20,
  },
  moodLabel: {
    ...Typography.button,
    textTransform: 'capitalize',
  },
  addTagContainer: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginTop: Spacing.md,
  },
  tagInput: {
    flex: 1,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    ...Typography.body,
  },
  addTagButton: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addTagButtonText: {
    ...Typography.button,
  },
});
