# 🔨 Build & Test Guide

## Prerequisites Setup

### 1. Environment Variables

Create a `.env` file in the project root:

```bash
# Copy the example
cp .env.example .env
```

Edit `.env` and add your actual keys:

```env
# RevenueCat API Keys (REQUIRED)
REVENUECAT_IOS_KEY=appl_YOUR_ACTUAL_IOS_KEY_HERE
REVENUECAT_ANDROID_KEY=goog_YOUR_ACTUAL_ANDROID_KEY_HERE

# Optional (if using these services)
DEEPGRAM_API_KEY=your_deepgram_key_here
SUPABASE_URL=your_supabase_url
SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 2. Install Dependencies

```bash
npm install
```

## 🧪 Testing Locally

### Development Build (Expo Go)

```bash
# Start Metro bundler
npx expo start

# Options:
# - Press 'i' for iOS Simulator
# - Press 'a' for Android Emulator
# - Scan QR code with Expo Go app for physical device
```

### Test Checklist

#### Theme Testing
- [ ] Open app and verify theme loads correctly
- [ ] Switch system theme (Light ↔ Dark) - app should update automatically
- [ ] Check all screens for consistent colors
- [ ] Verify text is readable in both modes
- [ ] Test on different screen sizes

#### RevenueCat Testing
- [ ] Check console for: "✅ RevenueCat initialized successfully"
- [ ] Navigate to Paywall screen
- [ ] Verify subscription packages load
- [ ] Check prices display correctly
- [ ] Test "Restore Purchases" button

#### Core Functionality
- [ ] Record a voice journal entry
- [ ] View entries in Calendar
- [ ] Check Insights screen
- [ ] Test search functionality
- [ ] Verify Settings work

## 📱 Production Build

### iOS Build

#### Prerequisites
- Apple Developer account ($99/year)
- App Store Connect app configured
- Certificates and provisioning profiles set up

#### Build Commands

```bash
# Install EAS CLI (if not installed)
npm install -g eas-cli

# Login to Expo
eas login

# Configure iOS build
eas build:configure

# Create production build
eas build --platform ios --profile production

# Or create development build
eas build --platform ios --profile development
```

#### Submit to App Store

```bash
# After build completes
eas submit --platform ios
```

### Android Build

#### Prerequisites
- Google Play Console account ($25 one-time)
- Signing key configured

#### Build Commands

```bash
# Create production build (AAB for Play Store)
eas build --platform android --profile production

# Or create APK for testing
eas build --platform android --profile preview
```

#### Submit to Play Store

```bash
# After build completes
eas submit --platform android
```

## 🐛 Common Issues & Fixes

### RevenueCat Initialization Failed

**Problem**: Console shows "❌ RevenueCat initialization failed"

**Solutions**:
1. Check your `.env` file exists and has correct keys
2. Verify keys start with `appl_` (iOS) or `goog_` (Android)
3. Restart Metro bundler: Stop (Ctrl+C) and run `npx expo start --clear`
4. Reinstall dependencies: `rm -rf node_modules && npm install`

### Theme Not Loading

**Problem**: App shows white screen or theme doesn't change

**Solutions**:
1. Clear cache: `npx expo start --clear`
2. Check imports in screen files
3. Verify `Colors` object is imported from `../constants/theme`
4. Check console for TypeScript errors

### Build Fails

**Problem**: EAS build fails

**Solutions**:
1. Check `eas.json` configuration
2. Verify all dependencies are compatible
3. Check build logs in Expo dashboard
4. Ensure environment variables are set in EAS:
   ```bash
   eas secret:create --name REVENUECAT_IOS_KEY --value appl_YOUR_KEY
   eas secret:create --name REVENUECAT_ANDROID_KEY --value goog_YOUR_KEY
   ```

### Module Not Found

**Problem**: Error: "Module '@env' not found"

**Solutions**:
1. Verify `react-native-dotenv` is installed: `npm install react-native-dotenv`
2. Check `babel.config.js` includes the dotenv plugin
3. Restart Metro: `npx expo start --clear`
4. Rebuild if using development client

## 📊 Performance Testing

### Metrics to Check
- [ ] App launches quickly (< 3 seconds)
- [ ] Smooth scrolling on all screens
- [ ] No memory leaks during extended use
- [ ] Theme switches smoothly
- [ ] Audio recording works without lag

### Tools
```bash
# React Native performance monitor
# Shake device → "Show Perf Monitor"

# or in terminal:
npx react-native log-android  # Android logs
npx react-native log-ios      # iOS logs
```

## 🎯 Release Checklist

Before submitting to stores:

### Functionality
- [ ] All features work on iOS
- [ ] All features work on Android
- [ ] RevenueCat purchases work
- [ ] Audio recording works
- [ ] Data persists correctly
- [ ] No crashes or errors

### Visual/UX
- [ ] Theme looks good in light mode
- [ ] Theme looks good in dark mode
- [ ] All text is readable
- [ ] Buttons respond to touch
- [ ] Animations are smooth
- [ ] Icons display correctly

### Compliance
- [ ] Privacy policy updated
- [ ] Terms of service created
- [ ] App Store listing ready
- [ ] Screenshots prepared
- [ ] App description written
- [ ] Keywords researched

### Technical
- [ ] Environment variables configured
- [ ] API keys secured (not in code)
- [ ] Error handling in place
- [ ] Analytics configured (optional)
- [ ] Crash reporting setup (optional)

## 📱 Device Testing Matrix

### iOS Testing
- [ ] iPhone SE (small screen)
- [ ] iPhone 14/15 (standard)
- [ ] iPhone 14/15 Plus (large)
- [ ] iPhone 14/15 Pro Max (extra large)
- [ ] iPad (if supporting tablets)

### Android Testing
- [ ] Small phone (5" screen)
- [ ] Standard phone (6" screen)
- [ ] Large phone (6.5"+ screen)
- [ ] Tablet (if supporting)

## 🚀 Deployment Commands

### Quick Commands Reference

```bash
# Development
npm start                    # Start Metro bundler
npx expo start --clear      # Start with cache cleared
npx expo start --ios        # Start iOS simulator
npx expo start --android    # Start Android emulator

# Building
eas build --platform ios --profile production     # iOS production
eas build --platform android --profile production # Android production
eas build --platform all --profile production     # Both platforms

# Submitting
eas submit --platform ios      # Submit to App Store
eas submit --platform android  # Submit to Play Store
eas submit --platform all      # Submit to both stores

# Status
eas build:list    # List recent builds
eas submit:list   # List recent submissions
```

## 📞 Support Resources

- **Expo Docs**: https://docs.expo.dev/
- **EAS Build Docs**: https://docs.expo.dev/build/introduction/
- **RevenueCat Docs**: https://docs.revenuecat.com/
- **React Navigation**: https://reactnavigation.org/

## ✅ Final Verification

Before going live:

```bash
# 1. Clean build
rm -rf node_modules
npm install

# 2. Clear cache and test
npx expo start --clear

# 3. Test on real devices
# - Scan QR code with Expo Go
# - Test all features
# - Check both light and dark themes

# 4. Create production build
eas build --platform all --profile production

# 5. Download and test production build
# - Install on physical devices
# - Test all features again
# - Verify RevenueCat works

# 6. Submit to stores
eas submit --platform all
```

---

**Build Status**: ✅ Ready for Testing
**Last Updated**: October 30, 2025

