import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  Alert,
  useColorScheme
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Colors, Spacing, Typography, BorderRadius, Shadows, Gradients } from '../constants/theme';
import { SafeLinearGradient } from '../components/SafeLinearGradient';
import { PressableButton } from '../components/PressableButton';
import { useUsageStore } from '../state/useUsageStore';
import { purchaseMonthly, purchaseYearly, restorePurchases, getOfferings } from '../services/purchases';
import type { PurchasesOffering } from 'react-native-purchases';

export function PaywallScreen() {
  const navigation = useNavigation();
  // Use system color scheme
  // FIXED LIGHT THEME - Always use light theme
  const colorScheme = 'light';
  const colors = Colors[colorScheme];
  
  const { attemptsUsed, remainingAttempts, isPro } = useUsageStore();
  
  const [loading, setLoading] = useState(false);
  const [offerings, setOfferings] = useState<PurchasesOffering | null>(null);
  const [monthlyPrice, setMonthlyPrice] = useState('₹299');
  const [yearlyPrice, setYearlyPrice] = useState('₹1,999');
  
  useEffect(() => {
    loadOfferings();
  }, []);
  
  const loadOfferings = async () => {
    try {
      const offers = await getOfferings();
      if (offers) {
        setOfferings(offers);
        
        // Extract actual prices from RevenueCat
        const monthly = offers.availablePackages.find(
          pkg => pkg.packageType === 'MONTHLY' || pkg.product.identifier.includes('monthly')
        );
        const yearly = offers.availablePackages.find(
          pkg => pkg.packageType === 'ANNUAL' || pkg.product.identifier.includes('yearly')
        );
        
        if (monthly) {
          setMonthlyPrice(monthly.product.priceString);
        }
        if (yearly) {
          setYearlyPrice(yearly.product.priceString);
        }
      }
    } catch (error) {
      console.error('Failed to load offerings:', error);
    }
  };
  
  const handleMonthlyPurchase = async () => {
    setLoading(true);
    try {
      const result = await purchaseMonthly();
      
      if (result.success) {
        Alert.alert(
          '🎉 Welcome to Pro!',
          'You now have unlimited journals with no ads!',
          [{ text: 'OK', onPress: () => navigation.goBack() }]
        );
      } else if (result.error !== 'Purchase cancelled') {
        Alert.alert('Purchase Failed', result.error || 'Please try again');
      }
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Purchase failed');
    } finally {
      setLoading(false);
    }
  };
  
  const handleYearlyPurchase = async () => {
    setLoading(true);
    try {
      const result = await purchaseYearly();
      
      if (result.success) {
        Alert.alert(
          '🎉 Welcome to Pro!',
          'You now have unlimited journals with no ads!',
          [{ text: 'OK', onPress: () => navigation.goBack() }]
        );
      } else if (result.error !== 'Purchase cancelled') {
        Alert.alert('Purchase Failed', result.error || 'Please try again');
      }
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Purchase failed');
    } finally {
      setLoading(false);
    }
  };
  
  const handleRestore = async () => {
    setLoading(true);
    try {
      const result = await restorePurchases();
      
      if (result.hasPro) {
        Alert.alert(
          'Restored!',
          'Your Pro subscription has been restored.',
          [{ text: 'OK', onPress: () => navigation.goBack() }]
        );
      } else {
        Alert.alert('No Purchases Found', 'No active subscriptions to restore');
      }
    } catch (error: any) {
      Alert.alert('Error', error.message || 'Restore failed');
    } finally {
      setLoading(false);
    }
  };
  
  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.closeButton}>
            <Text style={[styles.closeButtonText, { color: colors.text }]}>✕</Text>
          </TouchableOpacity>
          
          <Text style={[styles.title, { color: colors.text }]}>
            Upgrade to Pro
          </Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            You've used {attemptsUsed} of 5 free journals this month
          </Text>
        </View>
        
        {/* Benefits */}
        <View style={[styles.benefits, { backgroundColor: colors.surface }]}>
          <Text style={[styles.benefitsTitle, { color: colors.text }]}>
            ✨ Pro Benefits
          </Text>
          
          <BenefitItem 
            icon="📝"
            title="Unlimited Journals" 
            description="Record as many journals as you want every month"
            colors={colors}
          />
          <BenefitItem 
            icon="⏱️"
            title="Longer Entries" 
            description="Up to 10 minutes per recording"
            colors={colors}
          />
          <BenefitItem 
            icon="🎯"
            title="Priority Insights" 
            description="Get deeper AI-powered analysis"
            colors={colors}
          />
          <BenefitItem 
            icon="☁️"
            title="Cloud Backup" 
            description="Never lose your precious memories"
            colors={colors}
          />
        </View>
        
        {/* Pricing */}
        <View style={styles.pricing}>
          {/* Yearly - Best Value */}
          <PressableButton
            style={[styles.pricingCard, styles.bestValue, { backgroundColor: colors.accent }, Shadows.buttonLarge]}
            onPress={handleYearlyPurchase}
            disabled={loading}
          >
            {/* Base gradient for 3D effect */}
            <SafeLinearGradient
              colors={[...Gradients.button3D.colors]}
              start={Gradients.button3D.start}
              end={Gradients.button3D.end}
              locations={Gradients.button3D.locations}
              style={StyleSheet.absoluteFill}
              fallbackColor={colors.accent}
            />
            {/* Overlay for depth */}
            <SafeLinearGradient
              colors={[...Gradients.buttonOverlay.colors]}
              start={Gradients.buttonOverlay.start}
              end={Gradients.buttonOverlay.end}
              locations={Gradients.buttonOverlay.locations}
              style={StyleSheet.absoluteFill}
              fallbackColor="transparent"
            />
            {/* Content */}
            <View style={styles.pricingCardContent}>
              <View style={styles.bestValueBadge}>
                <Text style={styles.bestValueText}>BEST VALUE</Text>
              </View>
              <Text style={styles.pricingTitle}>Yearly</Text>
              <Text style={styles.pricingPrice}>{yearlyPrice}/year</Text>
              <Text style={styles.pricingNote}>Save 33% • Just ₹167/month</Text>
            </View>
          </PressableButton>
          
          {/* Monthly */}
          <PressableButton
            style={[styles.pricingCard, { backgroundColor: colors.surface, borderWidth: 2, borderColor: colors.border }, Shadows.button]}
            onPress={handleMonthlyPurchase}
            disabled={loading}
          >
            <SafeLinearGradient
              colors={['rgba(255, 255, 255, 0.2)', 'rgba(0, 0, 0, 0.05)']}
              start={{ x: 0, y: 0 }}
              end={{ x: 0, y: 1 }}
              style={StyleSheet.absoluteFill}
              fallbackColor="transparent"
            />
            <View style={styles.pricingCardContent}>
              <Text style={[styles.pricingTitle, { color: colors.text }]}>Monthly</Text>
              <Text style={[styles.pricingPrice, { color: colors.text }]}>{monthlyPrice}/month</Text>
              <Text style={[styles.pricingNote, { color: colors.textSecondary }]}>Cancel anytime</Text>
            </View>
          </PressableButton>
        </View>
        
        {/* Loading Indicator */}
        {loading && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={colors.accent} />
            <Text style={[styles.loadingText, { color: colors.textSecondary }]}>
              Processing...
            </Text>
          </View>
        )}
        
        {/* Restore Button */}
        <TouchableOpacity 
          style={styles.restoreButton}
          onPress={handleRestore}
          disabled={loading}
        >
          <Text style={[styles.restoreButtonText, { color: colors.textSecondary }]}>
            Restore Purchases
          </Text>
        </TouchableOpacity>
        
        {/* Fine Print */}
        <Text style={[styles.finePrint, { color: colors.textSecondary }]}>
          Subscriptions will automatically renew unless cancelled at least 24 hours before the end of the current period.
        </Text>
      </View>
    </ScrollView>
  );
}

function BenefitItem({ icon, title, description, colors }: any) {
  return (
    <View style={styles.benefitItem}>
      <Text style={styles.benefitIcon}>{icon}</Text>
      <View style={styles.benefitContent}>
        <Text style={[styles.benefitTitle, { color: colors.text }]}>{title}</Text>
        <Text style={[styles.benefitDescription, { color: colors.textSecondary }]}>
          {description}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  content: {
    padding: Spacing.lg
  },
  header: {
    marginBottom: Spacing.xl
  },
  closeButton: {
    alignSelf: 'flex-end',
    padding: Spacing.sm
  },
  closeButtonText: {
    fontSize: 24,
    fontWeight: '700'
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    marginBottom: Spacing.sm,
    textAlign: 'center'
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center'
  },
  benefits: {
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.xl,
    ...Shadows.md
  },
  benefitsTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: Spacing.md
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: Spacing.md
  },
  benefitIcon: {
    fontSize: 24,
    marginRight: Spacing.md
  },
  benefitContent: {
    flex: 1
  },
  benefitTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4
  },
  benefitDescription: {
    fontSize: 14
  },
  pricing: {
    marginBottom: Spacing.xl
  },
  pricingCard: {
    borderRadius: BorderRadius.lg,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    position: 'relative',
    overflow: 'hidden',
  },
  pricingCardContent: {
    position: 'relative',
    zIndex: 1,
  },
  bestValue: {
    borderWidth: 3,
    borderColor: '#FFD700'
  },
  bestValueBadge: {
    position: 'absolute',
    top: -12,
    right: Spacing.lg,
    backgroundColor: '#FFD700',
    paddingHorizontal: Spacing.md,
    paddingVertical: 4,
    borderRadius: BorderRadius.md
  },
  bestValueText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1A2F42'
  },
  pricingTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    marginBottom: 4
  },
  pricingPrice: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4
  },
  pricingNote: {
    fontSize: 14,
    color: '#E8F2F7'
  },
  loadingContainer: {
    alignItems: 'center',
    padding: Spacing.lg
  },
  loadingText: {
    marginTop: Spacing.sm,
    fontSize: 14
  },
  restoreButton: {
    padding: Spacing.md,
    alignItems: 'center',
    marginBottom: Spacing.md
  },
  restoreButtonText: {
    fontSize: 14,
    textDecorationLine: 'underline'
  },
  finePrint: {
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18
  }
});

