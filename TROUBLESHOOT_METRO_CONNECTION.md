# 🔧 Fix Metro Connection Error

## ⚠️ Error You're Seeing

```
There was a problem loading the project.
Unable to load script. Make sure you're running Metro...
```

This means your **development build** can't connect to the **Metro bundler** running on your computer.

## ✅ Quick Fix (Try This First!)

**On your phone:**
1. Tap the **"Reload"** button on the error screen
2. Wait a few seconds
3. The app should reconnect and load

If that doesn't work, follow the steps below:

---

## 🚀 Solution 1: Start Metro Server

**On your computer**, open a terminal and run:

```bash
npx expo start --dev-client
```

**Wait for this message:**
```
Metro waiting on exp://192.168.x.x:8081
Scan the QR code above with Expo Go (Android) or the Camera app (iOS)
```

Then:
1. **On your phone**, open the Vibe Journal app
2. It should **automatically detect** your computer
3. Tap to connect

---

## 📱 Solution 2: Use Tunnel Mode (If Same Network Fails)

If your phone and computer are on **different WiFi networks**, or LAN mode fails:

**On your computer:**
```bash
npx expo start --dev-client --tunnel
```

This creates a secure tunnel that works from anywhere!

**On your phone:**
1. Open Vibe Journal app
2. You'll see a connection screen
3. Enter the tunnel URL manually (shown in terminal)
   - Or scan the QR code
   - Should look like: `exp://u_xxxxx-bisprashant92-xxxx.exp.direct`

---

## 🔌 Solution 3: Use USB Connection

If WiFi is unreliable:

**Step 1: Enable USB Debugging**
1. On your phone: Settings → About Phone
2. Tap "Build Number" 7 times
3. Go back to Settings → Developer Options
4. Enable "USB Debugging"

**Step 2: Connect and Reverse Port**
```bash
# Connect phone via USB
adb devices

# Reverse the port so Metro is accessible
adb reverse tcp:8081 tcp:8081

# Start Metro
npx expo start --dev-client
```

**Step 3: In the App**
- Tap "Reload" in the error screen
- Should connect via USB now

---

## 🌐 Solution 4: Manual URL Entry

If auto-detection isn't working:

**Step 1: Find Your Computer's IP**
```bash
# On Windows (PowerShell):
ipconfig | findstr IPv4

# On Mac/Linux:
ifconfig | grep inet
```

**Step 2: Start Metro with LAN**
```bash
npx expo start --dev-client --lan
```

**Step 3: In App**
1. Tap "Enter URL manually" or swipe down for options
2. Enter: `exp://YOUR_IP:8081`
   - Example: `exp://192.168.1.100:8081`

---

## 🧹 Solution 5: Clear Cache and Restart

Sometimes cache gets corrupted:

```bash
# Stop Metro (Ctrl+C)

# Clear all caches
npx expo start --dev-client --clear

# Or nuclear option:
rm -rf node_modules
npm install
npx expo start --dev-client --clear
```

Then reload the app on your phone.

---

## 🚪 Solution 6: Check Firewall

Windows Firewall might be blocking Metro:

**On Windows:**
1. Open Windows Defender Firewall
2. Click "Allow an app or feature"
3. Make sure "Node.js" or "Node" is checked for Private networks
4. If not, click "Change Settings" → "Allow another app" → Browse → Find `C:\Program Files\nodejs\node.exe`

**Then restart Metro:**
```bash
npx expo start --dev-client
```

---

## 📋 Common Issues & Fixes

| Problem | Solution |
|---------|----------|
| "Cannot connect to Metro" | Make sure Metro is running: `npx expo start --dev-client` |
| "Unable to load script" | Port mismatch - try `adb reverse tcp:8081 tcp:8081` |
| App stuck on loading | Tap Reload button, or close and reopen app |
| QR code not working | Use manual URL entry or tunnel mode |
| "Connection refused" | Check firewall settings |
| Works on WiFi but not cellular | Normal - use tunnel mode for cellular |
| "Timeout" error | Restart Metro with `--clear` flag |

---

## ✅ Verification Checklist

After trying any solution above, verify:

- [ ] Metro server is running (no errors in terminal)
- [ ] You see the QR code in terminal
- [ ] Phone and computer are on same WiFi (or using tunnel)
- [ ] Vibe Journal app is open
- [ ] You tapped Reload
- [ ] App loads without errors

---

## 🎯 Most Common Fix

**90% of the time, this works:**

1. **On computer:** `npx expo start --dev-client --clear`
2. **Wait for Metro to start**
3. **On phone:** Open Vibe Journal app
4. **Tap "Reload" button**

That's it! 🎉

---

## 🆘 Still Not Working?

Try these diagnostic commands:

```bash
# Check if Metro is running
netstat -ano | findstr :8081

# Check if adb is working
adb devices

# Check network connectivity
ping YOUR_PHONE_IP

# See Metro logs
npx expo start --dev-client --verbose
```

Share the output if you need more help!

---

## 📚 Related Documentation

- `ANDROID_QUICKSTART.md` - Quick reference guide
- `ANDROID_DEVELOPMENT_GUIDE.md` - Detailed setup
- `EXPO_GO_INSTRUCTIONS.md` - Expo Go setup (different from dev builds)

---

**Last Updated:** Based on your current error  
**Status:** Connection troubleshooting guide

