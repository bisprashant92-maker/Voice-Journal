import React, { useState, useEffect, useRef } from 'react';
import { View, ViewStyle } from 'react-native';

interface SafeLinearGradientProps {
  colors: string[];
  fallbackColor?: string;
  style?: ViewStyle | ViewStyle[];
  start?: { x: number; y: number };
  end?: { x: number; y: number };
  locations?: number[];
  children?: React.ReactNode;
  [key: string]: any;
}

let LinearGradient: any = null;
let availabilityChecked = false;
let isLinearGradientAvailable = false;
let gradientModule: any = null;

// Lazy load LinearGradient to check if it's available
async function checkLinearGradientAvailability() {
  if (availabilityChecked) {
    return isLinearGradientAvailable;
  }
  
  availabilityChecked = true;

  // Skip loading in development if native module not available
  // This prevents "Can't find ViewManager" errors when module isn't in dev client
  if (__DEV__) {
    console.warn('SafeLinearGradient: Development mode - using fallback View');
    isLinearGradientAvailable = false;
    return false;
  }

  try {
    gradientModule = await import('expo-linear-gradient');
    LinearGradient = gradientModule.LinearGradient || gradientModule.default;
    isLinearGradientAvailable = LinearGradient != null && typeof LinearGradient === 'function';
    
    if (!isLinearGradientAvailable) {
      console.warn('SafeLinearGradient: LinearGradient not available, using fallback');
    }
  } catch (error) {
    console.warn('SafeLinearGradient: Failed to load expo-linear-gradient:', error);
    isLinearGradientAvailable = false;
  }
  
  return isLinearGradientAvailable;
}

// Try to sync check if module is available (for immediate fallback)
function trySyncCheck() {
  // Default to false in dev mode to prevent "Unimplemented component" errors
  // The component will check async and upgrade to LinearGradient if available
  if (__DEV__) {
    return false; // Start with fallback, upgrade if module loads successfully
  }
  return isLinearGradientAvailable;
}

/**
 * Safe wrapper for LinearGradient that falls back to a View if the native module fails
 * This handles cases where the native module isn't properly linked or initialized
 */
export function SafeLinearGradient({ 
  colors, 
  fallbackColor = '#FFFFFF', 
  style, 
  children,
  ...props 
}: SafeLinearGradientProps) {
  const [gradientAvailable, setGradientAvailable] = useState<boolean>(trySyncCheck());
  const [gradientComponent, setGradientComponent] = useState<any>(null);
  const hasTriedLoad = useRef(false);

  useEffect(() => {
    // Only check once
    if (hasTriedLoad.current) return;
    hasTriedLoad.current = true;

    checkLinearGradientAvailability().then((available) => {
      setGradientAvailable(available);
      if (available && LinearGradient) {
        setGradientComponent(() => LinearGradient);
      }
    });
  }, []);

  // Ensure colors is a valid array
  if (!colors || !Array.isArray(colors) || colors.length === 0) {
    console.warn('SafeLinearGradient: Invalid colors array, using fallback');
    return <View style={[{ backgroundColor: fallbackColor }, style]}>{children}</View>;
  }

  // If gradient is available and loaded, use it
  if (gradientAvailable && gradientComponent) {
    try {
      const Gradient = gradientComponent;
      return (
        <Gradient
          colors={colors}
          start={props.start}
          end={props.end}
          locations={props.locations}
          style={style}
        >
          {children}
        </Gradient>
      );
    } catch (error) {
      console.error('SafeLinearGradient: Error rendering LinearGradient:', error);
      // Fall through to fallback
    }
  }

  // Fallback to a plain View with the first color as background
  // This prevents the "Unimplemented component" error from showing
  const backgroundColor = colors && colors.length > 0 ? colors[0] : fallbackColor;
  
  return (
    <View style={[{ backgroundColor }, style]}>
      {children}
    </View>
  );
}

