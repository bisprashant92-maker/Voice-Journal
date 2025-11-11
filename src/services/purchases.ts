// Use type-only imports to avoid loading native module at import time
import type { 
  PurchasesOffering, 
  PurchasesPackage,
  CustomerInfo,
  LogLevel
} from 'react-native-purchases';
import { Platform } from 'react-native';
import { REVENUECAT_API_KEY, REVENUECAT_ENTITLEMENT_ID, REVENUECAT_OFFERING_ID } from '../config/app';
import { useUsageStore } from '../state/useUsageStore';

let isInitialized = false;
let PurchasesModule: any = null;

/**
 * Lazy load the Purchases module to avoid NativeEventEmitter errors
 * Call this before using any Purchases APIs
 */
async function getPurchases(): Promise<any> {
  if (PurchasesModule) {
    return PurchasesModule;
  }
  
  try {
    const module = await import('react-native-purchases');
    // Handle both default export and named exports
    PurchasesModule = module.default || module;
    return PurchasesModule;
  } catch (error) {
    console.error('Failed to load react-native-purchases:', error);
    throw error;
  }
}

/**
 * Initialize RevenueCat SDK
 * Call this once on app start
 */
export async function initPurchases(): Promise<void> {
  if (isInitialized) {
    console.log('RevenueCat already initialized');
    return;
  }
  
  try {
    // Wait for native modules to be ready
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const Purchases = await getPurchases();
    const { LogLevel: PurchasesLogLevel } = await import('react-native-purchases');
    
    // Set debug logs in development
    if (__DEV__ && PurchasesLogLevel) {
      Purchases.setLogLevel(PurchasesLogLevel.Debug);
    }
    
    // Configure with platform-specific API key
    const apiKey = Platform.OS === 'ios' ? REVENUECAT_API_KEY.ios : REVENUECAT_API_KEY.android;
    
    // Validate API key format
    if (!apiKey || apiKey === 'appl_XXXX' || apiKey === 'goog_XXXX') {
      const errorMsg = `Invalid RevenueCat API key for ${Platform.OS}. Please configure your API keys in .env file.`;
      console.error('❌', errorMsg);
      throw new Error(errorMsg);
    }
    
    // Validate API key format
    // RevenueCat keys can be: appl_... (iOS), goog_... (Android), or test_... (test/development)
    const isValidFormat = 
      apiKey.startsWith('appl_') || 
      apiKey.startsWith('goog_') || 
      apiKey.startsWith('test_');
    
    if (!isValidFormat) {
      const keyPreview = apiKey.length > 20 ? apiKey.substring(0, 20) + '...' : apiKey;
      const errorMsg = `Invalid RevenueCat API key format for ${Platform.OS}. Expected key starting with 'appl_' (iOS), 'goog_' (Android), or 'test_' (test key), but got: "${keyPreview}"\n\nPlease check:\n1. Create a .env file in project root\n2. Add: REVENUECAT_IOS_KEY=appl_YOUR_KEY or REVENUECAT_ANDROID_KEY=goog_YOUR_KEY\n3. Or set: EXPO_PUBLIC_REVENUECAT_IOS_KEY or EXPO_PUBLIC_REVENUECAT_ANDROID_KEY\n4. Restart Metro with: npx expo start --clear`;
      console.error('❌', errorMsg);
      throw new Error(errorMsg);
    }
    
    // Warn if using test key in production
    if (apiKey.startsWith('test_') && !__DEV__) {
      console.warn('⚠️ Using test RevenueCat API key in production build. Consider using platform-specific keys for production.');
    }
    
    console.log(`🔐 Initializing RevenueCat for ${Platform.OS}...`);
    
    // Initialize without appUserID (anonymous mode - device-based)
    await Purchases.configure({ apiKey });
    
    isInitialized = true;
    console.log('✅ RevenueCat initialized successfully');
    
    // Check entitlement status immediately
    await checkProStatus();
    
  } catch (error) {
    console.error('❌ Failed to initialize RevenueCat:', error);
    throw error;
  }
}

/**
 * Check if user has Pro entitlement
 * Updates the usage store accordingly
 */
export async function checkProStatus(): Promise<boolean> {
  try {
    const Purchases = await getPurchases();
    const customerInfo = await Purchases.getCustomerInfo();
    const hasPro = customerInfo.entitlements.active[REVENUECAT_ENTITLEMENT_ID] !== undefined;
    
    console.log(`🔍 Pro status: ${hasPro ? 'Active' : 'Inactive'}`);
    
    // Update usage store
    await useUsageStore.getState().setPro(hasPro);
    
    return hasPro;
  } catch (error) {
    console.error('Failed to check Pro status:', error);
    return false;
  }
}

/**
 * Get available offerings (subscription packages)
 * Uses the specific offering ID if configured, otherwise falls back to current offering
 */
export async function getOfferings(): Promise<PurchasesOffering | null> {
  try {
    const Purchases = await getPurchases();
    console.log('📦 Fetching offerings...');
    const offerings = await Purchases.getOfferings();
    
    // Try to get the specific offering by ID first
    if (REVENUECAT_OFFERING_ID && offerings.all && offerings.all[REVENUECAT_OFFERING_ID]) {
      const specificOffering = offerings.all[REVENUECAT_OFFERING_ID];
      console.log(`✅ Specific offering loaded (${REVENUECAT_OFFERING_ID}):`, specificOffering.availablePackages.length, 'packages');
      return specificOffering;
    }
    
    // Fallback to current offering
    if (offerings.current !== null) {
      console.log('✅ Current offering loaded:', offerings.current.availablePackages.length, 'packages');
      return offerings.current;
    }
    
    console.log('⚠️ No offerings available');
    return null;
  } catch (error) {
    console.error('Failed to fetch offerings:', error);
    return null;
  }
}

/**
 * Purchase monthly subscription
 */
export async function purchaseMonthly(): Promise<{ success: boolean; error?: string }> {
  try {
    const offerings = await getOfferings();
    
    if (!offerings) {
      return { success: false, error: 'No subscription packages available' };
    }
    
    // Find monthly package
    const monthlyPackage = offerings.availablePackages.find(
      pkg => pkg.packageType === 'MONTHLY' || pkg.product.identifier.includes('monthly')
    );
    
    if (!monthlyPackage) {
      return { success: false, error: 'Monthly subscription not found' };
    }
    
    const Purchases = await getPurchases();
    console.log('💳 Purchasing monthly subscription...');
    const { customerInfo } = await Purchases.purchasePackage(monthlyPackage);
    
    // Check if purchase was successful
    const hasPro = customerInfo.entitlements.active[REVENUECAT_ENTITLEMENT_ID] !== undefined;
    
    if (hasPro) {
      console.log('✅ Monthly subscription activated!');
      await useUsageStore.getState().setPro(true);
      return { success: true };
    } else {
      return { success: false, error: 'Subscription not activated' };
    }
    
  } catch (error: any) {
    console.error('❌ Purchase failed:', error);
    
    // User cancelled
    if (error.userCancelled) {
      return { success: false, error: 'Purchase cancelled' };
    }
    
    return { success: false, error: error.message || 'Purchase failed' };
  }
}

/**
 * Purchase yearly subscription
 */
export async function purchaseYearly(): Promise<{ success: boolean; error?: string }> {
  try {
    const offerings = await getOfferings();
    
    if (!offerings) {
      return { success: false, error: 'No subscription packages available' };
    }
    
    // Find annual package
    const yearlyPackage = offerings.availablePackages.find(
      pkg => pkg.packageType === 'ANNUAL' || pkg.product.identifier.includes('yearly')
    );
    
    if (!yearlyPackage) {
      return { success: false, error: 'Yearly subscription not found' };
    }
    
    const Purchases = await getPurchases();
    console.log('💳 Purchasing yearly subscription...');
    const { customerInfo } = await Purchases.purchasePackage(yearlyPackage);
    
    // Check if purchase was successful
    const hasPro = customerInfo.entitlements.active[REVENUECAT_ENTITLEMENT_ID] !== undefined;
    
    if (hasPro) {
      console.log('✅ Yearly subscription activated!');
      await useUsageStore.getState().setPro(true);
      return { success: true };
    } else {
      return { success: false, error: 'Subscription not activated' };
    }
    
  } catch (error: any) {
    console.error('❌ Purchase failed:', error);
    
    // User cancelled
    if (error.userCancelled) {
      return { success: false, error: 'Purchase cancelled' };
    }
    
    return { success: false, error: error.message || 'Purchase failed' };
  }
}

/**
 * Restore previous purchases
 */
export async function restorePurchases(): Promise<{ success: boolean; error?: string; hasPro: boolean }> {
  try {
    const Purchases = await getPurchases();
    console.log('🔄 Restoring purchases...');
    const customerInfo = await Purchases.restorePurchases();
    
    const hasPro = customerInfo.entitlements.active[REVENUECAT_ENTITLEMENT_ID] !== undefined;
    
    if (hasPro) {
      console.log('✅ Purchases restored - Pro active');
      await useUsageStore.getState().setPro(true);
      return { success: true, hasPro: true };
    } else {
      console.log('⚠️ No active subscriptions found');
      return { success: true, hasPro: false };
    }
    
  } catch (error: any) {
    console.error('❌ Restore failed:', error);
    return { success: false, error: error.message || 'Restore failed', hasPro: false };
  }
}

/**
 * Get customer info
 */
export async function getCustomerInfo(): Promise<CustomerInfo | null> {
  try {
    const Purchases = await getPurchases();
    return await Purchases.getCustomerInfo();
  } catch (error) {
    console.error('Failed to get customer info:', error);
    return null;
  }
}

/**
 * Check if user is Pro (cached)
 */
export function isProUser(): boolean {
  return useUsageStore.getState().isPro;
}

