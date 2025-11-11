import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Entry } from '../types';
import { Colors, Spacing, BorderRadius, Typography, Shadows } from '../constants/theme';
import { MoodChip } from './MoodChip';
import { TagChip } from './TagChip';

interface EntryCardProps {
  entry: Entry;
  onPress: () => void;
  colorScheme?: 'light' | 'dark';
}

export function EntryCard({ entry, onPress, colorScheme = 'light' }: EntryCardProps) {
  const colors = Colors[colorScheme];
  
  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    
    if (date.toDateString() === today.toDateString()) {
      return `Today, ${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    } else if (date.toDateString() === yesterday.toDateString()) {
      return `Yesterday, ${date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
    } else {
      return date.toLocaleDateString([], { month: 'short', day: 'numeric', year: 'numeric' });
    }
  };
  
  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };
  
  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor: colors.surface, borderColor: colors.border }, Shadows.sm]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>
          {entry.title}
        </Text>
        <Text style={[styles.duration, { color: colors.textSecondary }]}>
          {formatDuration(entry.duration)}
        </Text>
      </View>
      
      <Text style={[styles.date, { color: colors.textSecondary }]}>
        {formatDate(entry.createdAt)}
      </Text>
      
      {entry.transcript && (
        <Text style={[styles.transcript, { color: colors.textSecondary }]} numberOfLines={2}>
          {entry.transcript}
        </Text>
      )}
      
      <View style={styles.footer}>
        {entry.mood && <MoodChip mood={entry.mood} colorScheme={colorScheme} />}
        {entry.tags.slice(0, 3).map((tag, index) => (
          <TagChip key={index} tag={tag} colorScheme={colorScheme} />
        ))}
        {entry.tags.length > 3 && (
          <Text style={[styles.moreTag, { color: colors.textSecondary }]}>
            +{entry.tags.length - 3}
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    marginBottom: Spacing.md,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xs,
  },
  title: {
    ...Typography.h4,
    flex: 1,
    marginRight: Spacing.sm,
  },
  duration: {
    ...Typography.caption,
  },
  date: {
    ...Typography.bodySmall,
    marginBottom: Spacing.sm,
  },
  transcript: {
    ...Typography.bodySmall,
    marginBottom: Spacing.sm,
  },
  footer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs,
  },
  moreTag: {
    ...Typography.caption,
    paddingHorizontal: Spacing.xs,
    paddingVertical: 2,
  },
});

