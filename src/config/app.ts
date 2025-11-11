// App configuration constants for monetization and usage limits
// These values are used across both iOS and Android

// Environment variables for sensitive configuration
// Support both Expo public env (EXPO_PUBLIC_*) and optional '@env' (react-native-dotenv)
let DotEnv: any = {};
try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  DotEnv = require('@env');
} catch (e) {
  DotEnv = {};
}

// Usage Limits
export const FREE_ATTEMPTS_PER_MONTH = 5;
export const FREE_MAX_DURATION_SECONDS = 120; // 2 minutes
export const PRO_MAX_MINUTES_PER_MONTH = 120; // For future backend enforcement
export const PRO_MAX_DURATION_SECONDS = 600; // 10 minutes per recording

// RevenueCat Configuration
export const REVENUECAT_ENTITLEMENT_ID = "pro";
export const REVENUECAT_OFFERING_ID = "ofrng685d6e7b03"; // Specific offering ID from RevenueCat dashboard

export const PRODUCTS = {
  monthly: "com.vibejournal.pro.monthly",
  yearly: "com.vibejournal.pro.yearly"
};

// RevenueCat API Keys - loaded from environment variables
// To configure: Copy .env.example to .env and add your keys from RevenueCat dashboard
// Make sure to add .env to .gitignore to keep keys secure
const IOS_RC_KEY = process.env.EXPO_PUBLIC_REVENUECAT_IOS_KEY || DotEnv.REVENUECAT_IOS_KEY;
const ANDROID_RC_KEY = process.env.EXPO_PUBLIC_REVENUECAT_ANDROID_KEY || DotEnv.REVENUECAT_ANDROID_KEY;

export const REVENUECAT_API_KEY = {
  ios: IOS_RC_KEY || "appl_XXXX", // Fallback for development
  android: ANDROID_RC_KEY || "goog_XXXX" // Fallback for development
};

// Deepgram Configuration
export const DEEPGRAM_CONFIG = {
  model: "nova-2",
  summarize: "v2",
  sentiment: true,
  topics: true,
  smart_format: true,
  detect_language: true
};

