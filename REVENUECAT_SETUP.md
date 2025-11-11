# RevenueCat Configuration Guide

## ✅ Fixed Issues
- Moved API keys from hardcoded values to environment variables
- Added TypeScript definitions for environment variables
- Updated Babel configuration for dotenv support
- Created .env.example template

## 🔧 Setup Instructions

### 1. Create Your .env File

Copy the example file and add your actual RevenueCat API keys:

```bash
# Copy the example
cp .env.example .env

# Edit .env with your actual keys
```

### 2. Get Your RevenueCat API Keys

1. Go to [RevenueCat Dashboard](https://app.revenuecat.com)
2. Navigate to: **Project Settings** → **API Keys**
3. Copy your keys:
   - **iOS Key**: Starts with `appl_`
   - **Android Key**: Starts with `goog_`

### 3. Update Your .env File

```env
REVENUECAT_IOS_KEY=appl_YOUR_ACTUAL_IOS_KEY_HERE
REVENUECAT_ANDROID_KEY=goog_YOUR_ACTUAL_ANDROID_KEY_HERE
```

### 4. Restart Metro Bundler

After creating/updating your `.env` file:

```bash
# Stop the current Metro bundler (Ctrl+C)
# Clear cache and restart
npx expo start --clear
```

## 🔒 Security Notes

- ✅ `.env` is already in `.gitignore` - your keys won't be committed
- ✅ Keys are loaded at runtime, not bundled in the app
- ✅ Fallback values provided for development testing

## 🧪 Testing RevenueCat

After setup, test the integration:

```bash
# Run on iOS
npx expo start --ios

# Run on Android
npx expo start --android
```

Check the console logs for:
- ✅ `RevenueCat initialized successfully`
- ✅ `Pro status: Active/Inactive`

## ⚠️ Common Issues

### "RevenueCat initialization failed"
- Verify your API keys are correct in `.env`
- Ensure you're using the correct key for each platform
- Restart Metro bundler after changing `.env`

### "Module '@env' not found"
- Run `npm install` to ensure react-native-dotenv is installed
- Clear Metro cache: `npx expo start --clear`
- Restart VS Code/editor to refresh TypeScript

## 📱 Platform-Specific Keys

The app automatically uses the correct key based on the platform:

```typescript
// Automatically selects:
// - iOS: REVENUECAT_IOS_KEY
// - Android: REVENUECAT_ANDROID_KEY
```

## Next Steps

1. ✅ Create `.env` file with your actual keys
2. ✅ Restart Metro bundler
3. ✅ Test on both iOS and Android
4. ✅ Verify purchases work correctly

