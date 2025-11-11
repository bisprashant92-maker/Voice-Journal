# 📋 How to Get RevenueCat API Keys

## Step-by-Step Guide

### Step 1: Log in to RevenueCat

1. Go to https://app.revenuecat.com
2. Log in with your RevenueCat account
   - If you don't have an account, sign up (it's free)

### Step 2: Create or Select a Project

1. If you see a dashboard, you may already have a project
2. If this is your first time:
   - Click **"Create Project"** or **"New Project"**
   - Enter project name: "Vibe Journal" (or any name)
   - Click **"Create"**

### Step 3: Find Your API Keys

1. In your project dashboard, look for **"Settings"** or **"⚙️ Project Settings"**
2. Click on **"API Keys"** or **"Keys"** in the left sidebar
3. You'll see two sections:
   - **Apple App Store API Key** (starts with `appl_`)
   - **Google Play Store API Key** (starts with `goog_`)

### Step 4: Copy Your Keys

1. **iOS Key**: Copy the key that starts with `appl_`
   - It will look like: `appl_abc123xyz456...`
2. **Android Key**: Copy the key that starts with `goog_`
   - It will look like: `goog_def789uvw012...`

## 📝 Example

Your API Keys section should show something like:

```
Apple App Store API Key
appl_1234567890abcdefghijklmnopqrstuvwxyz

Google Play Store API Key  
goog_0987654321zyxwvutsrqponmlkjihgfedcba
```

## ⚠️ Important Notes

1. **Keys are Already Created**: RevenueCat automatically generates these keys when you create a project
2. **Public Keys**: These are safe to use in client apps (they're meant to be public)
3. **Different from Secret Keys**: Make sure you're copying the **API Keys**, not the secret keys
4. **Platform-Specific**: You need both iOS and Android keys even if you're only building for one platform

## 🔍 Where to Find API Keys in Dashboard

Navigation path:
```
RevenueCat Dashboard 
  → Select Your Project
  → Settings (⚙️ icon or sidebar)
  → API Keys
```

Alternative paths:
- **Project Settings** → **API Keys**
- **Settings** → **API Keys**
- Sometimes it's under **"Integrations"** or **"Configure"**

## 🚨 Can't Find API Keys?

If you can't see API Keys:

1. **Check Project Selection**: Make sure you've selected the correct project
2. **Check Permissions**: Ensure you have admin/owner access to the project
3. **New Project**: If you just created the project, refresh the page
4. **Contact Support**: If still not visible, the keys might need to be enabled by RevenueCat support

## ✅ After You Get Your Keys

1. Create `.env` file in project root
2. Add the keys:
   ```env
   REVENUECAT_IOS_KEY=appl_YOUR_ACTUAL_KEY_HERE
   REVENUECAT_ANDROID_KEY=goog_YOUR_ACTUAL_KEY_HERE
   ```
3. Restart Metro: `npx expo start --clear`

