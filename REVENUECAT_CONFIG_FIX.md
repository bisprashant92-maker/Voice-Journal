# RevenueCat Configuration Fix

## ✅ What Was Fixed

1. **Added API Key Validation**
   - Checks if API keys are missing or using placeholder values
   - Validates iOS keys start with `appl_`
   - Validates Android keys start with `goog_`
   - Provides clear error messages

2. **Updated Offering ID**
   - Set offering ID to: `ofrng685d6e7b03`
   - Updated `getOfferings()` to fetch specific offering first

3. **Improved Error Handling**
   - Better error messages when configuration is invalid
   - Graceful fallbacks in development

## 🔧 How to Fix "RevenueCat SDK Configuration is not valid"

### Step 1: Create `.env` File

If you don't have a `.env` file, create one in the project root:

```bash
# Create .env file
touch .env
```

### Step 2: Add Your RevenueCat API Keys

Edit `.env` and add your actual API keys:

```env
REVENUECAT_IOS_KEY=appl_YOUR_ACTUAL_IOS_KEY
REVENUECAT_ANDROID_KEY=goog_YOUR_ACTUAL_ANDROID_KEY
```

**Get your keys from**: https://app.revenuecat.com → Project Settings → API Keys

### Step 3: Verify Key Format

✅ **Correct:**
- iOS: `appl_abc123xyz...`
- Android: `goog_def456uvw...`

❌ **Wrong:**
- `appl_XXXX` (placeholder)
- `goog_XXXX` (placeholder)
- Missing keys

### Step 4: Restart Metro Bundler

After updating `.env`:

```bash
# Stop Metro (Ctrl+C)
# Clear cache and restart
npx expo start --clear
```

## 🧪 Verify Configuration

Check the console logs when the app starts:

✅ **Success:**
```
🔐 Initializing RevenueCat for android...
✅ RevenueCat initialized successfully
```

❌ **Error (Missing Keys):**
```
❌ Invalid RevenueCat API key for android. Please configure your API keys in .env file or environment variables.
```

❌ **Error (Wrong Format):**
```
❌ Invalid Android RevenueCat API key format. Expected key starting with 'goog_'.
```

## 📋 Checklist

- [ ] `.env` file exists in project root
- [ ] `REVENUECAT_IOS_KEY` is set (starts with `appl_`)
- [ ] `REVENUECAT_ANDROID_KEY` is set (starts with `goog_`)
- [ ] No placeholder values (`appl_XXXX` or `goog_XXXX`)
- [ ] Metro bundler restarted with `--clear`
- [ ] Console shows "✅ RevenueCat initialized successfully"

## 🔍 Current Configuration

- **Offering ID**: `ofrng685d6e7b03` ✅
- **Entitlement ID**: `pro` ✅
- **Free Plan Limit**: 5 attempts per month ✅

## 📝 Alternative: Use Environment Variables

If you prefer not to use `.env`, set environment variables before starting:

**Windows (PowerShell):**
```powershell
$env:EXPO_PUBLIC_REVENUECAT_IOS_KEY="appl_your_key"
$env:EXPO_PUBLIC_REVENUECAT_ANDROID_KEY="goog_your_key"
npx expo start
```

**Mac/Linux:**
```bash
export EXPO_PUBLIC_REVENUECAT_IOS_KEY="appl_your_key"
export EXPO_PUBLIC_REVENUECAT_ANDROID_KEY="goog_your_key"
npx expo start
```

## ⚠️ Important Notes

1. **Development Build Required**: RevenueCat requires a development build (not Expo Go)
   - Run: `eas build --profile development --platform android` or `--platform ios`

2. **API Keys are Public**: These keys are safe to include in client apps
   - They're different from secret keys (which should never be in the app)

3. **Offering ID**: Make sure `ofrng685d6e7b03` exists in your RevenueCat dashboard

