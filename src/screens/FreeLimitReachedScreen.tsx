import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  useColorScheme
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../constants/theme';
import { useUsageStore } from '../state/useUsageStore';

type NavigationProp = NativeStackNavigationProp<any>;

export function FreeLimitReachedScreen() {
  const navigation = useNavigation<NavigationProp>();
  // Use system color scheme
  // FIXED LIGHT THEME - Always use light theme
  const colorScheme = 'light';
  const colors = Colors[colorScheme];
  
  const [loading, setLoading] = useState(false);
  
  const handleGoPro = () => {
    navigation.navigate('Paywall');
  };
  
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        {/* Icon */}
        <View style={[styles.iconContainer, { backgroundColor: colors.surface }]}>
          <Text style={styles.icon}>📝</Text>
        </View>
        
        {/* Title */}
        <Text style={[styles.title, { color: colors.text }]}>
          Free Limit Reached
        </Text>
        
        {/* Subtitle */}
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          You've used all 5 free journals for this month.{'\n'}
          Upgrade to Pro for unlimited access!
        </Text>
        
        {/* Options */}
        <View style={styles.options}>
          {/* Go Pro Option */}
          <TouchableOpacity
            style={[styles.button, styles.secondaryButton, { 
              backgroundColor: colors.primary,
              borderColor: colors.accent 
            }]}
            onPress={handleGoPro}
            disabled={loading}
          >
            <Text style={styles.buttonIcon}>⭐</Text>
            <View style={styles.buttonContent}>
              <Text style={[styles.secondaryButtonText, { color: colors.text }]}>
                Upgrade to Pro
              </Text>
              <Text style={[styles.buttonSubtext, { color: colors.textSecondary }]}>
                Unlimited journals • 10 min entries • Premium insights
              </Text>
            </View>
          </TouchableOpacity>
        </View>
        
        {/* Info */}
        <View style={[styles.infoBox, { backgroundColor: colors.surface }]}>
          <Text style={[styles.infoText, { color: colors.textSecondary }]}>
            💡 Your free journals reset on the 1st of each month
          </Text>
        </View>
        
        {/* Back Button */}
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={[styles.backButtonText, { color: colors.textSecondary }]}>
            ← Go Back
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  content: {
    flex: 1,
    padding: Spacing.xl,
    justifyContent: 'center',
    alignItems: 'center'
  },
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: BorderRadius.full,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Spacing.xl,
    ...Shadows.lg
  },
  icon: {
    fontSize: 48
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: Spacing.sm
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: Spacing.xxl
  },
  options: {
    width: '100%',
    marginBottom: Spacing.xl
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.md,
    ...Shadows.md
  },
  primaryButton: {
    minHeight: 80
  },
  secondaryButton: {
    borderWidth: 2,
    minHeight: 80
  },
  buttonIcon: {
    fontSize: 32,
    marginRight: Spacing.md
  },
  buttonContent: {
    flex: 1
  },
  primaryButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4
  },
  secondaryButtonText: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 4
  },
  buttonSubtext: {
    fontSize: 14,
    color: '#E8F2F7'
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: Spacing.lg
  },
  dividerLine: {
    flex: 1,
    height: 1
  },
  dividerText: {
    marginHorizontal: Spacing.md,
    fontSize: 14,
    fontWeight: '600'
  },
  noticeBanner: {
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.md
  },
  noticeText: {
    fontSize: 14,
    textAlign: 'center'
  },
  infoBox: {
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.lg,
    ...Shadows.sm
  },
  infoText: {
    fontSize: 14,
    textAlign: 'center'
  },
  backButton: {
    padding: Spacing.md
  },
  backButtonText: {
    fontSize: 16,
    textAlign: 'center'
  }
});

