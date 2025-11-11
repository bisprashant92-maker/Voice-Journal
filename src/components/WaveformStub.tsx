import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Colors, Spacing } from '../constants/theme';

interface WaveformStubProps {
  isRecording?: boolean;
  colorScheme?: 'light' | 'dark';
}

export function WaveformStub({ isRecording = false, colorScheme = 'light' }: WaveformStubProps) {
  const colors = Colors[colorScheme];
  
  // Generate random heights for waveform bars
  const bars = Array.from({ length: 40 }, () => Math.random() * 80 + 20);
  
  return (
    <View style={styles.container}>
      {bars.map((height, index) => (
        <View
          key={index}
          style={[
            styles.bar,
            {
              height: isRecording ? height : height * 0.5,
              backgroundColor: isRecording ? colors.accent : colors.border,
            },
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: 100,
    paddingHorizontal: Spacing.md,
  },
  bar: {
    width: 3,
    borderRadius: 2,
  },
});

