# Troubleshooting Android Internal Error

## Current Status
- ✅ Development client rebuilt with expo-linear-gradient
- ✅ Tunnel mode is active (working across networks)
- ⚠️ Android internal error reported

## Step 1: Check the Specific Error

The "Android internal error" message is generic. We need to see the actual error details:

### Option A: Check Metro Bundler Logs
Look at the terminal where `npx expo start --tunnel` is running. You should see:
- Red error messages
- Stack traces
- Module loading errors

### Option B: Check Device Logs
On your Android device:
1. Open the dev client
2. If there's an error screen, take a screenshot
3. Look for any error messages or stack traces

### Option C: Enable Remote Debugging
1. In the dev client, shake your device or press Ctrl+M (emulator)
2. Select "Debug" or "Show Dev Menu"
3. Enable "Remote JS Debugging"
4. Check the browser console at `chrome://inspect`

## Common Causes & Fixes

### 1. LinearGradient Module Not Found
**Symptoms:** Error about "Native module not found" or "LinearGradient"

**Fix:**
- ✅ Already added `expo-linear-gradient` to plugins in `app.json`
- You'll need to rebuild the dev client again:
  ```bash
  eas build --platform android --profile development
  ```
- Install the new APK

### 2. Network/Connection Issues
**Symptoms:** Connection timeouts, "failed to connect"

**Current Status:** Using tunnel mode (✅ working)
- Connection URL: `https://u_vbnx8-bisprashant92-8082.exp.direct`
- Make sure you scan the new QR code from the tunnel connection

### 3. Cache Issues
**Fix:**
```bash
# Stop Metro (Ctrl+C)
npx expo start --clear --tunnel
```

### 4. JavaScript Errors
**Check:**
- Open the dev menu on your device
- Check Metro logs for red errors
- Look for import errors, syntax errors, or runtime errors

### 5. Native Module Mismatch
**Symptoms:** App crashes immediately or module errors

**Fix:** Make sure you're using the NEW dev client you just built, not the old one
1. Uninstall any old dev client completely
2. Install the new APK from the build link
3. Restart the app

## Next Steps

1. **Share the specific error message:**
   - Copy/paste the error from Metro logs
   - Or describe what you see on the device

2. **Verify you're using the new dev client:**
   - The new APK should show "Vibe Journal Development Build"
   - Make sure it's the one you just installed

3. **Check Metro logs:**
   - Look for any red error messages
   - Share the full error stack trace if available

## Quick Test

Try this to isolate the issue:

1. **Restart Metro:**
   ```bash
   # Stop current Metro (Ctrl+C)
   npx expo start --clear --tunnel
   ```

2. **On your device:**
   - Close the dev client completely
   - Reopen it
   - Scan the new QR code from tunnel

3. **If it still fails:**
   - Note the exact error message
   - Check Metro terminal for errors
   - Check device logs if possible

---

**Please share:**
- The exact error message from Metro logs
- Or a screenshot of the error on your device
- What happens when you try to connect (does it crash? show an error screen?)

