import React, { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator, StyleSheet, useColorScheme } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { useFonts, Merienda_400Regular, Merienda_700Bold } from '@expo-google-fonts/merienda';
import { Navigation } from './src/navigation';
import { initDatabase } from './src/db';
import { useEntries } from './src/store/useEntries';
import { Colors } from './src/constants/theme';
import { initializeUsage } from './src/state/useUsageStore';
import { initRevenueCat } from './src/services/revenuecat';

export default function App() {
  // FIXED LIGHT THEME - Always use light theme regardless of system settings
  // This matches Figma design exactly
  const colorScheme = 'light';
  const colors = Colors[colorScheme];
  const [isReady, setIsReady] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const loadEntries = useEntries((state) => state.loadEntries);
  
  // Load custom fonts
  const [fontsLoaded] = useFonts({
    Merienda_400Regular,
    Merienda_700Bold,
  });
  
  useEffect(() => {
    if (fontsLoaded) {
      initializeApp();
    }
  }, [fontsLoaded]);

  // Configure RevenueCat after app is ready (safe and idempotent)
  // Must wait for app initialization to ensure native modules are ready
  useEffect(() => {
    if (isReady) {
      // Delay RevenueCat initialization slightly to ensure native bridge is ready
      const timer = setTimeout(() => {
        initRevenueCat();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isReady]);
  
  const initializeApp = async () => {
    try {
      console.log('Starting app initialization...');
      
      // Initialize database
      await initDatabase();
      console.log('✓ Database initialized');
      
      // Load entries into store
      await loadEntries();
      console.log('✓ Entries loaded');
      
      // Initialize usage tracking
      await initializeUsage();
      console.log('✓ Usage tracking initialized');
      
      // RevenueCat is configured in a separate effect; proceed regardless
      
      setIsReady(true);
      console.log('✓ App ready!');
    } catch (err: any) {
      console.error('Failed to initialize app:', err);
      setError(err?.message || 'Unknown error');
      // Still set ready to show error screen
      setIsReady(true);
    }
  };
  
  if (!fontsLoaded || !isReady) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={{ marginTop: 16, color: colors.text, fontSize: 16 }}>Loading Vibe Journal...</Text>
      </View>
    );
  }
  
  if (error) {
    return (
      <View style={[styles.loadingContainer, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.error, textAlign: 'center', padding: 20, fontSize: 16 }}>Error: {error}</Text>
      </View>
    );
  }
  
  return (
    <SafeAreaProvider>
      <GestureHandlerRootView style={styles.container}>
        <Navigation />
        <StatusBar style="dark" />
      </GestureHandlerRootView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
