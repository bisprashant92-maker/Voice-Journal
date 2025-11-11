# Troubleshooting java.io.IOException

## What is IOException?
`java.io.IOException` is a Java/Android error that occurs when there's a problem with file operations, network operations, or device storage.

## Common Causes

### 1. **File System Permissions**
Android might be blocking file access. The app needs:
- Storage permission (usually auto-granted for app's own directory)
- Read/Write permissions for the app's document directory

### 2. **Missing Files**
The app might be trying to access a file that doesn't exist:
- Audio files that were deleted
- Database files that weren't created properly
- Temporary files that were cleaned up

### 3. **Storage Full**
Device storage might be full, preventing file writes.

### 4. **Network Issues**
When making API calls (transcription, AI analysis), network timeouts can cause IOException.

## Where It's Likely Happening

### Recording Screen - Audio File Operations
```typescript
// src/screens/RecordingScreen.tsx
await FileSystem.copyAsync({ from: uri, to: newUri });
```

### AI Service - Reading Audio Files
```typescript
// src/services/ai.ts
const audioBase64 = await FileSystem.readAsStringAsync(audioUri, {
  encoding: FileSystem.EncodingType.Base64,
});
```

### Settings - Exporting Data
```typescript
// src/screens/SettingsScreen.tsx
await FileSystem.writeAsStringAsync(fileUri, json);
```

## How to Fix

### Step 1: Check the Full Error Message
Look at the Metro terminal or device logs for the complete error. It should show:
- What file was being accessed
- What operation failed (read/write/copy)
- The exact error message

### Step 2: Check Device Storage
1. Go to Settings → Storage
2. Make sure there's free space (at least 100MB)
3. Clear some space if needed

### Step 3: Clear App Data
1. Settings → Apps → Vibe Journal Development Build
2. Storage → Clear Data
3. Restart the app

### Step 4: Check File Paths
Make sure the app has access to:
- Document directory: `FileSystem.documentDirectory`
- Cache directory: `FileSystem.cacheDirectory`

### Step 5: Restart Metro with Clean Cache
```bash
npx expo start --clear --tunnel
```

## Quick Test

Try this to isolate the issue:

1. **Does it happen when recording?**
   - Try recording a short audio clip
   - Check if error happens on save

2. **Does it happen when exporting?**
   - Try exporting data from Settings
   - Check if error happens on export

3. **Does it happen on app start?**
   - Clear app data
   - Restart app
   - Check if database initializes

## If You See the Error

Please share:
1. **When does it happen?**
   - On app start?
   - When recording?
   - When saving?
   - When exporting?

2. **Full error message from Metro terminal** (not just "IOException")

3. **What were you doing when it happened?**

---

**Most common fix:** Clear app data and restart, or free up device storage.

