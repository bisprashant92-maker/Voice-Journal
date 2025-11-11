# ⚡ Quick Fix - Do This NOW

## Your Error:
"Unable to load script" - Metro can't connect

## What I Just Did:
I opened a new PowerShell window that's starting Metro for you.

## What YOU Need to Do:

### Step 1: Wait for the QR Code
Look at the **new PowerShell window** that just opened. Wait 10-20 seconds until you see:
```
✔ Metro waiting on exp://...
```

### Step 2: Reload Your App
**On your phone:**
1. Tap the **"Reload"** button in the Vibe Journal app
2. Wait a few seconds
3. Should connect now! ✅

---

## If That Doesn't Work:

### Try Tunnel Mode

In the PowerShell window:

1. Press **Ctrl+C** to stop Metro
2. Run this command:
   ```bash
   npx expo start --dev-client --tunnel
   ```

3. Wait for the NEW QR code to appear

4. In the app, you should see options:
   - Tap **"Enter URL manually"**
   - Or scan the **QR code** with your camera

---

## Most Likely Cause:

You opened the app but Metro wasn't running yet. Now that Metro is starting, just **reload** and it should work!

**Try tapping Reload now!** 🔄

