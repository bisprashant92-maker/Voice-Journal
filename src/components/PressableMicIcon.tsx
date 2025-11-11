import React, { useRef } from 'react';
import { Animated, StyleProp, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface PressableMicIconProps {
  size?: number;
  color?: string;
  isPressed?: boolean;
  style?: StyleProp<ViewStyle>;
}

/**
 * Mic icon that scales down when pressed
 * Simple animation that works reliably
 */
export function PressableMicIcon({ 
  size = 48, 
  color = '#F43F5E',
  isPressed = false,
  style 
}: PressableMicIconProps) {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  React.useEffect(() => {
    if (isPressed) {
      // Scale down slightly when recording
      Animated.spring(scaleAnim, {
        toValue: 0.92,
        useNativeDriver: true,
        tension: 300,
        friction: 10,
      }).start();
    } else {
      // Scale back to normal
      Animated.spring(scaleAnim, {
        toValue: 1,
        useNativeDriver: true,
        tension: 300,
        friction: 10,
      }).start();
    }
  }, [isPressed, scaleAnim]);

  return (
    <Animated.View
      style={[
        {
          transform: [{ scale: scaleAnim }],
        },
        style,
      ]}
    >
      <Ionicons name="mic" size={size} color={color} />
    </Animated.View>
  );
}

