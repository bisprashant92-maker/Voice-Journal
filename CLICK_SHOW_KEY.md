# 🔍 How to Reveal Your RevenueCat API Key

## ✅ You DO Have an API Key!

Looking at your RevenueCat dashboard, I can see you have:
- **SDK API key** for "Test Store" 
- Created on: Nov 03, 2025
- Status: **Hidden** (shows "Show key")

## 🎯 What You Need to Do

### Step 1: Find the SDK API Keys Section

On the API keys page, scroll down past the "Secret API keys" section.

You'll see **"SDK API keys"** section below it.

### Step 2: Click "Show key"

1. In the SDK API keys table, find the row for **"Test Store"**
2. In the **"Public API key"** column, you'll see a link that says **"Show key"**
3. **Click on "Show key"** - this will reveal your actual API key

### Step 3: Copy the Key

After clicking "Show key", you'll see:
- The full API key (starts with `appl_` for iOS or `goog_` for Android)
- A copy button or icon next to it
- Copy the entire key

## 📋 What You'll See

**Before clicking:**
```
Public API key: Show key (link)
```

**After clicking "Show key":**
```
Public API key: appl_1234567890abcdefghijklmnopqrstuvwxyz [Copy] [Hide]
```

## ⚠️ Important Notes

1. **SDK API keys** = What you need (Public keys)
2. **Secret API keys** = Not what you need (those are for backend)
3. The key is **hidden by default** for security - you need to click to reveal it

## 🎯 Next Steps

Once you click "Show key" and copy it:

1. Create `.env` file in your project root
2. Add the key:
   ```env
   REVENUECAT_IOS_KEY=appl_YOUR_COPIED_KEY_HERE
   REVENUECAT_ANDROID_KEY=goog_YOUR_COPIED_KEY_HERE
   ```
3. Restart Metro: `npx expo start --clear`

## 🔍 Need Both iOS and Android Keys?

You currently see "Test Store" - this might be:
- A test app (which is fine to use)
- Or you may need to check if there are other apps in your project

To check:
1. Look at the dropdown at the top (where it says "Main Voice Journal APP")
2. Or go to **"Apps & providers"** in the sidebar to see all your apps
3. Each app should have its own SDK API key

## ✅ Summary

**You DO have an API key** - it's just hidden! 

1. Go to SDK API keys section
2. Click **"Show key"** next to "Test Store"
3. Copy the revealed key
4. Add it to your `.env` file
5. Restart Metro

