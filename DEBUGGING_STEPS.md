# Debugging Steps for Android Internal Error

## Current Situation
- ✅ Tunnel mode working (`https://u_vbnx8-bisprashant92-8082.exp.direct`)
- ✅ Metro restarted with tunnel
- ⚠️ Need to identify the specific error

## How to Get Error Details

### Method 1: Check Metro Terminal
The Metro bundler terminal will show JavaScript errors in red. Look for:
- Red error messages
- Stack traces starting with "Error:" or "TypeError:"
- Module not found errors
- Any red text after you connect

### Method 2: Device Error Screen
When you see "Android internal error" on your device:
1. Look for a detailed error message below it
2. Scroll down if there's more text
3. Take a screenshot and share it

### Method 3: Enable Remote Debugging
1. On your Android device, shake it (or use Ctrl+M on emulator)
2. Select "Debug" from the dev menu
3. Chrome will open at `chrome://inspect`
4. Click "inspect" on your device
5. Check the Console tab for errors

### Method 4: Check Logcat (Advanced)
If you have ADB connected:
```bash
adb logcat | grep -i "error\|exception\|crash"
```

## Common Error Types

### 1. "Native module not found: LinearGradient"
**Solution:** The plugin was added after build. Need to rebuild:
```bash
eas build --platform android --profile development
```

### 2. JavaScript Runtime Error
**Solution:** Check the error message - it will tell you which file/line has the issue

### 3. Network/Connection Error
**Solution:** Already using tunnel mode, but make sure you:
- Scan the NEW QR code from tunnel connection
- Don't use the old LAN URL

### 4. App Crashes on Startup
**Solution:** Could be:
- Missing environment variables
- Database initialization error
- Missing permissions

## Next Steps

1. **Connect your device:**
   - Open the dev client on Android
   - Scan the tunnel QR code (the new one showing `exp.direct` URL)

2. **Watch the Metro terminal:**
   - Any errors will appear in red
   - Copy/paste the full error message

3. **Share the error:**
   - Exact error message
   - Stack trace if available
   - What screen you see it on (home, recording, etc.)

## Quick Test

Try this to verify connection:
1. Metro is running with tunnel ✅
2. Scan QR code on device
3. Watch for errors in Metro terminal
4. Note what happens - does it:
   - Connect but show error screen?
   - Crash immediately?
   - Show "Android internal error"?
   - Load but then error when navigating?

**The more details you can provide, the faster we can fix it!**

