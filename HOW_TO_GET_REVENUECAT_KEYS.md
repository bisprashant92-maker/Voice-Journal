# 🔑 How to Get RevenueCat API Keys - Step by Step

## Overview
RevenueCat API keys are **automatically generated** when you create a project. You don't create them manually - you just copy them from your dashboard.

---

## 📋 Step-by-Step Instructions

### Step 1: Sign Up / Log In to RevenueCat

1. Go to **https://app.revenuecat.com**
2. Click **"Sign Up"** (if new) or **"Log In"** (if you have an account)
3. Complete the signup/login process
   - You can sign up with Google, GitHub, or email

### Step 2: Create a Project (if first time)

1. After logging in, you'll see the dashboard
2. If you see "Create Project" or "New Project", click it
3. Enter project details:
   - **Project Name**: "Vibe Journal" (or any name)
   - Click **"Create Project"**

**Note**: If you already have a project, skip to Step 3.

### Step 3: Navigate to API Keys

1. In your RevenueCat dashboard, look for **"Settings"** in the left sidebar
2. Click on **"Settings"** or **"⚙️ Project Settings"**
3. In the settings menu, click **"API Keys"** or **"Keys"**

**Alternative paths**:
- Dashboard → Your Project → **Settings** → **API Keys**
- Top right menu → **Settings** → **API Keys**
- Sometimes under **"Integrate"** → **"API Keys"**

### Step 4: Copy Your API Keys

You should see **two keys**:

1. **Apple App Store API Key**
   - Starts with: `appl_`
   - Example: `appl_1234567890abcdefghijklmnopqrstuvwxyz`
   - Click the **copy icon** or select and copy

2. **Google Play Store API Key**
   - Starts with: `goog_`
   - Example: `goog_0987654321zyxwvutsrqponmlkjihgfedcba`
   - Click the **copy icon** or select and copy

---

## 📝 Visual Guide

```
RevenueCat Dashboard
│
├── Projects
│   └── Your Project Name
│       │
│       ├── Overview
│       ├── Products
│       ├── Customers
│       ├── ⚙️ Settings  ← CLICK HERE
│       │   │
│       │   ├── General
│       │   ├── API Keys  ← THEN CLICK HERE
│       │   ├── Integrations
│       │   └── ...
│       │
│       └── ...
```

---

## ✅ After You Get Your Keys

### Step 1: Create `.env` File

In your project root folder, create a file named `.env`:

**Windows PowerShell:**
```powershell
cd "C:\Users\Dudes\Documents\trae_projects\Vibe Journal\VibeJournal"
New-Item -Path .env -ItemType File
```

**Or just create manually:**
- Right-click in the project folder
- New → Text Document
- Rename to `.env` (make sure it's `.env`, not `.env.txt`)

### Step 2: Add Your Keys to `.env`

Open `.env` in a text editor and paste your keys:

```env
REVENUECAT_IOS_KEY=appl_YOUR_ACTUAL_IOS_KEY_HERE
REVENUECAT_ANDROID_KEY=goog_YOUR_ACTUAL_ANDROID_KEY_HERE
```

**Important:**
- Replace `YOUR_ACTUAL_IOS_KEY_HERE` with the key you copied
- Replace `YOUR_ACTUAL_ANDROID_KEY_HERE` with the key you copied
- No spaces around the `=` sign
- No quotes around the keys

**Example:**
```env
REVENUECAT_IOS_KEY=appl_1234567890abcdefghijklmnopqrstuvwxyz
REVENUECAT_ANDROID_KEY=goog_0987654321zyxwvutsrqponmlkjihgfedcba
```

### Step 3: Restart Metro Bundler

```bash
# Stop Metro (Ctrl+C)
npx expo start --clear
```

---

## 🚨 Troubleshooting

### "I don't see API Keys section"

**Possible reasons:**
1. **Wrong project selected**: Make sure you've selected the correct project
2. **Insufficient permissions**: You need admin/owner access
3. **New project**: If you just created it, try refreshing the page
4. **Different UI**: The dashboard UI might have changed - look for:
   - "Keys" instead of "API Keys"
   - "Integrate" → "API Keys"
   - "Developer" → "API Keys"

### "I can't find Settings"

Look for:
- ⚙️ Gear icon (top right or sidebar)
- "Project Settings"
- "Configure"
- Three dots menu (⋯) → Settings

### "I don't have a RevenueCat account"

1. Go to https://app.revenuecat.com
2. Click **"Sign Up"**
3. Choose signup method (Google/GitHub/Email)
4. Follow the prompts to create your account
5. RevenueCat is **free** to use

---

## 📸 Where to Look

In the RevenueCat dashboard, API keys are typically located:

1. **Main navigation** → **Settings** → **API Keys**
2. **Project dropdown** → **Settings** → **API Keys**
3. **Quick access**: Sometimes shown directly on the project overview page

The keys section will show:
- Key name/description
- The actual key string (starts with `appl_` or `goog_`)
- Copy button or icon

---

## ⚡ Quick Summary

1. ✅ Go to https://app.revenuecat.com
2. ✅ Log in (or sign up if new)
3. ✅ Select/Create your project
4. ✅ Go to **Settings** → **API Keys**
5. ✅ Copy both keys (iOS `appl_...` and Android `goog_...`)
6. ✅ Create `.env` file in project root
7. ✅ Paste keys into `.env`
8. ✅ Run `npx expo start --clear`

---

## 📞 Still Can't Find Keys?

If you've tried all the above and still can't see API Keys:

1. **Check RevenueCat Documentation**: https://docs.revenuecat.com/docs/api-keys
2. **Contact RevenueCat Support**: support@revenuecat.com
3. **Try searching in dashboard**: Use Ctrl+F (Cmd+F on Mac) to search for "API" or "Keys"

The keys **should be visible** - they're automatically created for every project!

