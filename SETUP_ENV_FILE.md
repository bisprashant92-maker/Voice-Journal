# 📝 How to Create .env File with Your RevenueCat Key

## Your API Key
```
test_degSlcklSCkxZKTFLdFjQKFWgss
```

This is a **test key** from RevenueCat - perfect for development!

## Step-by-Step Setup

### Step 1: Create `.env` File

**In your project root folder** (same folder as `package.json`):

**Windows PowerShell:**
```powershell
cd "C:\Users\Dudes\Documents\trae_projects\Vibe Journal\VibeJournal"
New-Item -Path .env -ItemType File
```

**Or manually:**
1. Open the project folder in File Explorer
2. Right-click → New → Text Document
3. Name it `.env` (make sure it's `.env`, NOT `.env.txt`)
   - If Windows asks about changing extension, click "Yes"

### Step 2: Open `.env` in Text Editor

Right-click `.env` → Open with → Notepad (or any text editor)

### Step 3: Add Your API Key

Copy and paste this into the `.env` file:

```env
REVENUECAT_IOS_KEY=test_degSlcklSCkxZKTFLdFjQKFWgss
REVENUECAT_ANDROID_KEY=test_degSlcklSCkxZKTFLdFjQKFWgss
```

**Important:**
- No spaces around the `=` sign
- No quotes around the key
- Save the file after editing

### Step 4: Verify File Location

Make sure `.env` is in the **project root**:
```
VibeJournal/
├── .env          ← Should be here
├── package.json
├── app.json
├── src/
└── ...
```

### Step 5: Restart Metro Bundler

```bash
# Stop Metro if running (Ctrl+C)
npx expo start --clear
```

## ✅ Verify It Worked

After restarting Metro, check the console. You should see:

```
🔐 Initializing RevenueCat for ios... (or android)
✅ RevenueCat initialized successfully
```

## 📝 Complete .env File Example

Your `.env` file should look exactly like this:

```env
REVENUECAT_IOS_KEY=test_degSlcklSCkxZKTFLdFjQKFWgss
REVENUECAT_ANDROID_KEY=test_degSlcklSCkxZKTFLdFjQKFWgss
```

## ⚠️ Note About Test Keys

Your key starts with `test_` which means:
- ✅ Perfect for development and testing
- ✅ Works for both iOS and Android in development
- ⚠️ For production, you'll want separate `appl_` (iOS) and `goog_` (Android) keys

For now, using the same test key for both platforms is fine for development!

## 🐛 Troubleshooting

### File not found
- Make sure file is named exactly `.env` (not `.env.txt`)
- Make sure it's in the project root (same folder as `package.json`)

### Still getting errors
1. Check `.env` file content - make sure no extra spaces
2. Restart Metro: `npx expo start --clear`
3. Close and reopen your editor (sometimes it caches)

