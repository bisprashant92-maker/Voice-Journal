# 🚨 Quick Fix: RevenueCat iOS API Key Error

## The Error
```
❌ Invalid iOS RevenueCat API key format. Expected key starting with 'appl_'.
```

## ✅ Solution (3 Steps)

### Step 1: Create `.env` File

In your project root, create a file named `.env`:

**Windows PowerShell:**
```powershell
New-Item -Path .env -ItemType File
```

**Mac/Linux:**
```bash
touch .env
```

### Step 2: Add Your RevenueCat API Keys

Open `.env` in a text editor and add:

```env
REVENUECAT_IOS_KEY=appl_YOUR_ACTUAL_IOS_KEY_HERE
REVENUECAT_ANDROID_KEY=goog_YOUR_ACTUAL_ANDROID_KEY_HERE
```

**Get your keys from:**
1. Go to https://app.revenuecat.com
2. Select your project
3. Go to **Project Settings** → **API Keys**
4. Copy:
   - **iOS Key** (starts with `appl_`)
   - **Android Key** (starts with `goog_`)

### Step 3: Restart Metro Bundler

**IMPORTANT:** After creating/updating `.env`, you MUST restart Metro:

```bash
# Stop Metro (Ctrl+C)
# Clear cache and restart
npx expo start --clear
```

## 🔍 Verify It Worked

After restarting, check the console. You should see:

```
🔐 Initializing RevenueCat for ios...
✅ RevenueCat initialized successfully
```

If you still see errors, the error message will now show **what key was loaded**, which helps debug.

## 📝 Alternative: Use Environment Variables

If you prefer not to use `.env`, set environment variables:

**Windows PowerShell:**
```powershell
$env:EXPO_PUBLIC_REVENUECAT_IOS_KEY="appl_your_key"
$env:EXPO_PUBLIC_REVENUECAT_ANDROID_KEY="goog_your_key"
npx expo start --clear
```

**Mac/Linux:**
```bash
export EXPO_PUBLIC_REVENUECAT_IOS_KEY="appl_your_key"
export EXPO_PUBLIC_REVENUECAT_ANDROID_KEY="goog_your_key"
npx expo start --clear
```

## ⚠️ Important Notes

1. **File Location**: `.env` must be in the **project root** (same folder as `package.json`)

2. **File Format**: No spaces around `=`
   - ✅ Correct: `REVENUECAT_IOS_KEY=appl_abc123`
   - ❌ Wrong: `REVENUECAT_IOS_KEY = appl_abc123`

3. **No Quotes Needed**: Don't add quotes around the key
   - ✅ Correct: `REVENUECAT_IOS_KEY=appl_abc123`
   - ❌ Wrong: `REVENUECAT_IOS_KEY="appl_abc123"`

4. **Restart Required**: Metro bundler caches environment variables, so you MUST restart with `--clear`

## 🐛 Still Having Issues?

The improved error message will show you **exactly what key was loaded**. Check:
- Is the key value correct?
- Does it start with `appl_` for iOS or `goog_` for Android?
- Did you restart Metro with `--clear`?

If the error shows an empty string or "appl_XXXX", the `.env` file isn't being loaded. Make sure:
- `.env` file exists in project root
- File is named exactly `.env` (not `.env.txt` or `env`)
- You restarted Metro with `--clear`

