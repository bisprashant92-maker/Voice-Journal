# ⚡ Quick Start Guide

## 🚀 Get Running in 3 Steps

### Step 1: Setup Environment Variables (2 minutes)

```bash
# Copy the template
cp .env.example .env
```

Then edit `.env` and add your RevenueCat keys:
```env
REVENUECAT_IOS_KEY=appl_YOUR_KEY_HERE
REVENUECAT_ANDROID_KEY=goog_YOUR_KEY_HERE
```

**Get your keys from**: https://app.revenuecat.com/settings/api-keys

### Step 2: Install Dependencies (1 minute)

```bash
npm install
```

### Step 3: Start the App (30 seconds)

```bash
npx expo start
```

Then:
- Press **`i`** for iOS Simulator
- Press **`a`** for Android Emulator  
- Or scan QR code with Expo Go app

## ✅ Verification

### You should see:
1. ✅ App launches successfully
2. ✅ Theme looks beautiful (warm cream/purple in light mode, dark gray/lavender in dark)
3. ✅ Console shows: "✅ RevenueCat initialized successfully"
4. ✅ No error messages

### Test theme switching:
1. Change phone to Dark Mode → App updates automatically
2. Change phone to Light Mode → App updates automatically

## 🎨 What You'll See

### New Theme Features
- **Light Mode**: Warm cream background with soft purple accents
- **Dark Mode**: Deep gray background with lavender accents
- **Automatic**: Matches your phone's theme setting
- **Smooth**: Instant transitions between modes

## 🐛 Troubleshooting

### "RevenueCat initialization failed"
```bash
# Make sure .env file exists and has correct keys
cat .env

# Restart with cleared cache
npx expo start --clear
```

### "Module '@env' not found"
```bash
# Reinstall and clear cache
rm -rf node_modules
npm install
npx expo start --clear
```

### Theme not updating
```bash
# Clear Metro cache
npx expo start --clear
```

## 📱 Full Guides

Need more help? Check these detailed guides:
- **UPDATE_SUMMARY.md** - Complete overview of all changes
- **REVENUECAT_SETUP.md** - RevenueCat detailed setup
- **THEME_UPDATE_COMPLETE.md** - Theme system documentation
- **BUILD_TEST_GUIDE.md** - Production build guide

---

**That's it!** You should now have a beautiful, fully-themed app running locally. 🎉

