import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Circle } from 'react-native-svg';
import { Mood } from '../types';
import { moodColors } from './MoodChip';

interface DonutChartProps {
  data: Record<Mood, number>;
  size?: number;
  strokeWidth?: number;
}

export function DonutChart({ data, size = 200, strokeWidth = 20 }: DonutChartProps) {
  const filteredData = Object.entries(data).filter(([, count]) => count > 0) as [Mood, number][];
  const total = filteredData.reduce((sum, [, count]) => sum + count, 0);
  
  if (total === 0) {
    return null;
  }
  
  const radius = (size - strokeWidth) / 2;
  const center = size / 2;
  const circumference = 2 * Math.PI * radius;
  let currentOffset = 0;
  
  const segments = filteredData.map(([mood, count]) => {
    const percentage = count / total;
    const strokeDasharray = `${circumference * percentage} ${circumference}`;
    const rotation = (currentOffset / circumference) * 360;
    
    const segment = {
      strokeDasharray,
      rotation,
      color: moodColors[mood],
      mood,
    };
    
    currentOffset += circumference * percentage;
    return segment;
  });
  
  return (
    <View style={[styles.container, { width: size, height: size }]}>
      <Svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        {segments.map(({ strokeDasharray, rotation, color }, index) => (
          <Circle
            key={index}
            cx={center}
            cy={center}
            r={radius}
            fill="transparent"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeDasharray={strokeDasharray}
            strokeDashoffset={0}
            transform={`rotate(${rotation} ${center} ${center})`}
            strokeLinecap="round"
          />
        ))}
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

