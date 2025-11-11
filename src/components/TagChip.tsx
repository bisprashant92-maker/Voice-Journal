import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Spacing, BorderRadius, Typography } from '../constants/theme';

interface TagChipProps {
  tag: string;
  colorScheme?: 'light' | 'dark';
}

export function TagChip({ tag, colorScheme = 'light' }: TagChipProps) {
  const colors = Colors[colorScheme];
  
  return (
    <View style={[styles.container, { backgroundColor: colors.accentRose + '20', borderColor: colors.accentRose }]}>
      <Text style={[styles.text, { color: colors.accentRose }]}>#{tag}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
  },
  text: {
    ...Typography.caption,
    fontWeight: '500',
  },
});

