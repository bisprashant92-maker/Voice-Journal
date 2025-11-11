import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Mood } from '../types';
import { Colors, Spacing, BorderRadius, Typography } from '../constants/theme';

interface MoodChipProps {
  mood: Mood;
  colorScheme?: 'light' | 'dark';
}

export const moodEmojis: Record<Mood, string> = {
  happy: '😊',
  sad: '😢',
  anxious: '😰',
  calm: '😌',
  excited: '🤩',
  angry: '😠',
  neutral: '😐',
};

export const moodColors: Record<Mood, string> = {
  happy: '#FFD700',
  sad: '#4682B4',
  anxious: '#FF8C00',
  calm: '#9ACD32',
  excited: '#FF69B4',
  angry: '#DC143C',
  neutral: '#A9A9A9',
};

export function MoodChip({ mood, colorScheme = 'light' }: MoodChipProps) {
  const colors = Colors[colorScheme];
  const moodColor = moodColors[mood];
  
  return (
    <View style={[styles.container, { backgroundColor: `${moodColor}20`, borderColor: moodColor }]}>
      <Text style={styles.emoji}>{moodEmojis[mood]}</Text>
      <Text style={[styles.text, { color: colors.text }]}>{mood}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
  },
  emoji: {
    fontSize: 14,
    marginRight: 4,
  },
  text: {
    ...Typography.caption,
    fontWeight: '500',
  },
});

