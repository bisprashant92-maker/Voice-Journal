import { Platform } from 'react-native';
import { REVENUECAT_API_KEY } from '../config/app';

let hasConfiguredRevenueCat = false;

/**
 * Initialize RevenueCat SDK (safe in development and idempotent)
 * Must be called after React Native native modules are ready
 */
export async function initRevenueCat(): Promise<void> {
  if (hasConfiguredRevenueCat) {
    return;
  }

  try {
    // Wait a bit to ensure native modules are fully initialized
    await new Promise(resolve => setTimeout(resolve, 200));
    
    // Dynamically import native module so Expo Go doesn't crash
    const purchaseModule = await import('react-native-purchases').catch(() => null);
    if (!purchaseModule) {
      if (__DEV__) console.log('Skipping RevenueCat: native module unavailable (Expo Go).');
      return;
    }

    const { default: Purchases, LogLevel } = purchaseModule;
    
    if (!Purchases) {
      if (__DEV__) console.log('Skipping RevenueCat: Purchases not available.');
      return;
    }

    // Check if native module is ready by checking if configure method exists
    if (typeof Purchases.configure !== 'function') {
      if (__DEV__) console.warn('RevenueCat native module not ready yet, will retry later.');
      return;
    }

    if (__DEV__ && LogLevel) {
      Purchases.setLogLevel(LogLevel.Debug);
    }

    const apiKey = Platform.OS === 'ios' ? REVENUECAT_API_KEY.ios : REVENUECAT_API_KEY.android;

    // Validate API key exists and is not placeholder
    if (!apiKey || apiKey === 'appl_XXXX' || apiKey === 'goog_XXXX') {
      const errorMsg = `Invalid RevenueCat API key for ${Platform.OS}. Please configure your API keys in .env file or environment variables.`;
      console.error('❌', errorMsg);
      if (__DEV__) {
        console.warn('RevenueCat will not be initialized until valid API keys are provided.');
      }
      return; // Do not crash in development if keys are missing
    }

    // Validate API key format
    // RevenueCat keys can be: appl_... (iOS), goog_... (Android), or test_... (test/development)
    const isValidFormat = 
      apiKey.startsWith('appl_') || 
      apiKey.startsWith('goog_') || 
      apiKey.startsWith('test_');
    
    if (!isValidFormat) {
      const keyPreview = apiKey.length > 20 ? apiKey.substring(0, 20) + '...' : apiKey;
      const errorMsg = `Invalid RevenueCat API key format for ${Platform.OS}. Expected key starting with 'appl_' (iOS), 'goog_' (Android), or 'test_' (test key), but got: "${keyPreview}"\n\nPlease check:\n1. Create a .env file in project root\n2. Add your RevenueCat API keys\n3. Restart Metro with: npx expo start --clear`;
      console.error('❌', errorMsg);
      if (__DEV__) {
        console.warn('RevenueCat will not be initialized until a valid API key is provided.');
      }
      return;
    }
    
    // Warn if using test key in production
    if (apiKey.startsWith('test_') && !__DEV__) {
      console.warn('⚠️ Using test RevenueCat API key in production build. Consider using platform-specific keys for production.');
    }

    await Purchases.configure({ apiKey });
    hasConfiguredRevenueCat = true;
    if (__DEV__) {
      console.log('✅ RevenueCat configured');
    }
  } catch (error: any) {
    // Never crash the app during development
    console.error('⚠️ Failed to configure RevenueCat:', error);
    // If it's a NativeEventEmitter error, it means native modules aren't ready yet
    if (error?.message?.includes('NativeEventEmitter')) {
      if (__DEV__) {
        console.warn('Native modules not ready, RevenueCat will be initialized later when needed.');
      }
    }
  }
}


