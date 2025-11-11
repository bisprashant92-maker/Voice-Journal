# Diagnosing Android Internal Error

## Critical: We Need the Actual Error Message

"Android internal error" is a generic error. To fix it, we need the **actual error message**.

## How to Get the Error

### Method 1: Check Metro Terminal (EASIEST)
Look at the terminal where `npx expo start --tunnel` is running:
1. When the error appears on your device
2. **Check the Metro terminal** - you should see red error messages
3. Copy the **entire error message** including the stack trace
4. It will look something like:
   ```
   ERROR  Error: ...
   ERROR  Invariant Violation: ...
   ERROR  TypeError: ...
   ```

### Method 2: Enable Remote Debugging
1. On your Android device, **shake it** (or press Ctrl+M on emulator)
2. Tap **"Debug"** or "Show Dev Menu"
3. Enable **"Remote JS Debugging"**
4. Chrome will open automatically
5. Open **Chrome DevTools** → **Console** tab
6. You'll see the exact error there

### Method 3: Check Device Logs
If you have ADB connected:
```bash
adb logcat | grep -i "error\|exception\|crash\|react"
```

## Common Causes

### 1. LinearGradient Native Module Issue
**Symptoms:** Error mentions "LinearGradient" or "Native module"

**What to check:**
- Did you install the NEW APK from build `cb5d86ca-f441-4f7a-bf13-79e8a7c9159b`?
- Did you uninstall the old dev client?
- Is `expo-linear-gradient` in package.json? (✅ Yes, it is)

### 2. JavaScript Runtime Error
**Symptoms:** Error in Metro shows a specific file/line

**Common issues:**
- Undefined variable
- Null reference
- Invalid function call
- Module import error

### 3. Initialization Error
**Symptoms:** App crashes immediately on load

**Check:**
- Database initialization
- RevenueCat initialization
- Font loading

## Quick Test

Try this to see if it's a LinearGradient issue:

1. **Temporarily comment out LinearGradient** in `RecordingScreen.tsx`:
   - Replace `<LinearGradient>` with a regular `<View>`
   - If the error goes away → it's a LinearGradient issue
   - If the error persists → it's something else

2. **Check if error happens on a specific screen:**
   - Does it crash on home screen?
   - Does it crash when navigating to recording screen?
   - Does it crash when trying to record?

## What We Need From You

Please share:
1. **The exact error message from Metro terminal** (red text)
2. **When does it happen?** (on app start, when navigating, when recording?)
3. **Did you install the new APK?** (build ID: cb5d86ca-f441-4f7a-bf13-79e8a7c9159b)

---

**Without the actual error message, we're guessing. The Metro terminal will show us exactly what's wrong!**

