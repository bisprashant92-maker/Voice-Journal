import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, useColorScheme, Alert, ActivityIndicator } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { SafeLinearGradient } from '../components/SafeLinearGradient';
import { PressableButton } from '../components/PressableButton';
import { PressableMicIcon } from '../components/PressableMicIcon';
import { Audio } from 'expo-av';
import * as FileSystem from 'expo-file-system/legacy';
import { useEntries } from '../store/useEntries';
import { Colors, Spacing, Typography, BorderRadius, Shadows, Gradients } from '../constants/theme';
import { transcribeAudioWithDeepgram, analyzeTranscript } from '../services/ai';
import { useUsageStore } from '../state/useUsageStore';
import { canUserRecord } from '../services/deepgram';

type NavigationProp = NativeStackNavigationProp<any>;

export function RecordingScreen() {
  const navigation = useNavigation<NavigationProp>();
  const insets = useSafeAreaInsets();
  // Use system color scheme
  // FIXED LIGHT THEME - Always use light theme
  const colorScheme = 'light';
  const colors = Colors[colorScheme];
  const { addEntry } = useEntries();
  
  const [recording, setRecording] = useState<Audio.Recording | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [duration, setDuration] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStep, setProcessingStep] = useState('');
  
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    
    if (isRecording && !isPaused) {
      interval = setInterval(() => {
        setDuration((prev) => {
          const newDuration = prev + 1;
          console.log('Timer tick:', newDuration); // Debug log
          return newDuration;
        });
      }, 1000);
    }
    
    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [isRecording, isPaused]);
  
  useEffect(() => {
    requestPermissions();
    
    return () => {
      if (recording) {
        recording.stopAndUnloadAsync();
      }
    };
  }, []);
  
  const requestPermissions = async () => {
    try {
      const { status } = await Audio.requestPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Required', 'Microphone permission is required to record audio.');
        navigation.navigate('Home');
      }
    } catch (error) {
      console.error('Failed to request permissions:', error);
    }
  };
  
  const startRecording = async () => {
    // Check usage limits before starting
    const recordCheck = canUserRecord();
    if (!recordCheck.allowed) {
      // Navigate to limit reached screen
      navigation.navigate('FreeLimitReached');
      return;
    }
    
    try {
      await Audio.setAudioModeAsync({
        allowsRecordingIOS: true,
        playsInSilentModeIOS: true,
      });
      
      const { recording: newRecording } = await Audio.Recording.createAsync(
        Audio.RecordingOptionsPresets.HIGH_QUALITY
      );
      
      // Reset duration first, then set recording and state
      setDuration(0);
      setRecording(newRecording);
      setIsPaused(false);
      setIsRecording(true);
      console.log('Recording started, timer should begin updating...');
    } catch (error) {
      console.error('Failed to start recording:', error);
      Alert.alert('Error', 'Failed to start recording');
    }
  };
  
  const pauseRecording = async () => {
    if (!recording) return;
    
    try {
      if (isPaused) {
        await recording.startAsync();
        setIsPaused(false);
      } else {
        await recording.pauseAsync();
        setIsPaused(true);
      }
    } catch (error) {
      console.error('Failed to pause/resume recording:', error);
    }
  };
  
  const stopRecording = async () => {
    if (!recording) return;
    
    try {
      setIsProcessing(true);
      setProcessingStep('Saving recording...');
      
      await recording.stopAndUnloadAsync();
      const uri = recording.getURI();
      
      if (!uri) {
        throw new Error('No recording URI');
      }
      
      // Copy to permanent location
      const fileName = `recording_${Date.now()}.m4a`;
      const documentDir = (FileSystem as any).documentDirectory;
      
      console.log('📁 Document directory:', documentDir);
      console.log('📁 Source URI:', uri);
      
      if (!documentDir) {
        console.error('❌ Document directory not available');
        throw new Error('Document directory not available');
      }
      
      const newUri = documentDir + fileName;
      console.log('📁 Destination URI:', newUri);
      
      // Ensure the directory exists
      try {
        const dirInfo = await FileSystem.getInfoAsync(documentDir);
        console.log('📁 Directory info:', dirInfo);
        if (!dirInfo.exists) {
          throw new Error('Document directory does not exist');
        }
      } catch (dirError: any) {
        console.error('❌ Directory check failed:', dirError);
        throw new Error(`Cannot access document directory: ${dirError.message}`);
      }
      
      // Check source file exists
      try {
        const sourceInfo = await FileSystem.getInfoAsync(uri);
        console.log('📁 Source file info:', sourceInfo);
        if (!sourceInfo.exists) {
          throw new Error(`Source recording file does not exist: ${uri}`);
        }
      } catch (sourceError: any) {
        console.error('❌ Source file check failed:', sourceError);
        throw new Error(`Cannot access source file: ${sourceError.message}`);
      }
      
      // Copy file
      try {
        console.log('📋 Copying file...');
        await FileSystem.copyAsync({ from: uri, to: newUri });
        console.log('✅ File copied successfully');
      } catch (copyError: any) {
        console.error('❌ File copy failed:', copyError);
        console.error('❌ Copy error details:', {
          from: uri,
          to: newUri,
          error: copyError.message,
          stack: copyError.stack
        });
        throw new Error(`Failed to save recording: ${copyError.message}`);
      }
      
      // Step 1: Transcribe audio using speech recognition
      setProcessingStep('Transcribing audio...');
      const transcript = await transcribeAudioWithDeepgram(newUri);
      
      // Step 2: Generate AI insights from transcript (local analysis)
      setProcessingStep('Analyzing transcript...');
      const insights = await analyzeTranscript(transcript);
      
      // Step 3: Create entry in database with transcript, insights, and auto-assigned mood
      setProcessingStep('Saving entry...');
      const entry = await addEntry({
        audioUri: newUri,
        duration,
        transcript,
        // No title provided - database will auto-generate "Day, Date, Time" format
        mood: insights.suggestedMood, // Auto-assign mood based on sentiment
        aiSummary: insights.summary,
        aiTopics: insights.topics,
        aiSentiment: insights.sentiment,
        aiGeneratedAt: insights.generatedAt,
      });
      
      setRecording(null);
      setIsRecording(false);
      setIsProcessing(false);
      
      // Navigate to entry screen (use navigate not replace to keep tab navigation)
      navigation.navigate('Entry', { entryId: entry.id });
    } catch (error) {
      console.error('Failed to stop recording:', error);
      setIsProcessing(false);
      Alert.alert('Error', 'Failed to process recording. Please try again.');
    }
  };
  
  const cancelRecording = async () => {
    if (recording) {
      await recording.stopAndUnloadAsync();
      setRecording(null);
      setIsRecording(false);
    }
    navigation.navigate('Home');
  };
  
  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };
  
  return (
    <SafeLinearGradient
      colors={[...Gradients.background.colors]}
      start={Gradients.background.start}
      end={Gradients.background.end}
      style={[styles.container, { paddingTop: insets.top }]}
      fallbackColor={colors.background}
    >
      {/* Header with Close Button */}
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: colors.text }]}>New Entry</Text>
        <TouchableOpacity
          onPress={cancelRecording}
          style={styles.closeButton}
        >
          <Text style={[styles.closeButtonText, { color: colors.text }]}>✕</Text>
        </TouchableOpacity>
      </View>
      
      {/* Big Button in Center */}
      <View style={styles.centerContent}>
        {/* Large Circular Recording Button with Gradient Border */}
        <PressableButton
          onPress={isRecording ? pauseRecording : startRecording}
          style={styles.recordingButtonContainer}
        >
          {/* Base gradient border with shadow */}
          <View style={[styles.recordingButtonBorder, Shadows.buttonLarge]}>
            <SafeLinearGradient
              colors={[...Gradients.button3D.colors]}
              start={Gradients.button3D.start}
              end={Gradients.button3D.end}
              locations={Gradients.button3D.locations}
              style={StyleSheet.absoluteFill}
              fallbackColor={colors.accent}
            />
            {/* Overlay for 3D depth */}
            <SafeLinearGradient
              colors={[...Gradients.buttonOverlay.colors]}
              start={Gradients.buttonOverlay.start}
              end={Gradients.buttonOverlay.end}
              locations={Gradients.buttonOverlay.locations}
              style={StyleSheet.absoluteFill}
              fallbackColor="transparent"
            />
            {/* Inner white circle */}
            <View style={styles.recordingButtonInner}>
              <PressableMicIcon 
                size={48} 
                color={colors.accentRose}
                isPressed={isRecording && !isPaused}
              />
            </View>
          </View>
        </PressableButton>
        
        <Text style={[styles.durationText, { color: colors.text }]}>
          {formatDuration(duration)}
        </Text>
        <Text style={[styles.subtitleText, { color: colors.textSecondary }]}>
          {isRecording ? (isPaused ? 'Tap to resume' : 'Tap to pause') : 'Tap to start recording'}
        </Text>
        
        {/* Save Button - Only visible when recording */}
        {isRecording && (
          <PressableButton
            style={[styles.saveButton, { backgroundColor: colors.success }, Shadows.button]}
            onPress={stopRecording}
          >
            <SafeLinearGradient
              colors={['rgba(255, 255, 255, 0.3)', 'rgba(0, 0, 0, 0.1)']}
              start={{ x: 0, y: 0 }}
              end={{ x: 0, y: 1 }}
              style={StyleSheet.absoluteFill}
              fallbackColor="transparent"
            />
            <Ionicons name="checkmark" size={24} color={colors.primaryForeground} />
          </PressableButton>
        )}
      </View>
      
      {/* Processing Overlay */}
      {isProcessing && (
        <View style={styles.processingOverlay}>
          <View style={[styles.processingCard, { backgroundColor: colors.surface }]}>
            <ActivityIndicator size="large" color={colors.accent} />
            <Text style={[styles.processingText, { color: colors.text }]}>
              {processingStep}
            </Text>
            <Text style={[styles.processingHint, { color: colors.textSecondary }]}>
              This may take a moment...
            </Text>
          </View>
        </View>
      )}
    </SafeLinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xl,
  },
  headerTitle: {
    ...Typography.h1,
    fontSize: 28,
  },
  closeButton: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeButtonText: {
    fontSize: 24,
    fontWeight: '300',
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.xl,
  },
  recordingButtonContainer: {
    marginBottom: Spacing.xl,
  },
  recordingButtonBorder: {
    width: 224,
    height: 224,
    borderRadius: 112,
    padding: 8,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    overflow: 'hidden',
  },
  recordingButtonInner: {
    width: 208,
    height: 208,
    borderRadius: 104,
    backgroundColor: Colors.light.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  durationText: {
    ...Typography.h1,
    fontSize: 48,
    fontWeight: '700',
    lineHeight: 56,
    marginTop: Spacing.xl,
    marginBottom: Spacing.md,
  },
  subtitleText: {
    ...Typography.body,
    marginTop: Spacing.lg,
    textAlign: 'center',
  },
  saveButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.xl,
  },
  processingOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(3, 2, 19, 0.7)', // Using theme primary color with opacity
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  processingCard: {
    padding: Spacing.xl,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
    minWidth: 250,
    ...Shadows.lg,
  },
  processingText: {
    ...Typography.h4,
    marginTop: Spacing.md,
    textAlign: 'center',
  },
  processingHint: {
    ...Typography.caption,
    marginTop: Spacing.sm,
    textAlign: 'center',
  },
});
