# Android Development Build Guide for Vibe Journal

## 📱 Overview

This guide walks you through building and installing a development build of Vibe Journal on Android devices. Development builds include the Expo Dev Client, allowing you to test your app with native modules and rapid iteration.

## 🎯 What You'll Accomplish

1. Build a development APK using EAS Build
2. Install the app on your Android device
3. Connect to the dev server for live development
4. Test all native features (audio recording, SQLite, etc.)

---

## Prerequisites

### 1. EAS CLI Installation

```bash
npm install -g eas-cli
```

Verify installation:
```bash
eas --version
```

### 2. Expo Account

- Sign up at https://expo.dev if you don't have an account
- Login via CLI:

```bash
eas login
```

### 3. Android Device or Emulator

**Physical Device (Recommended):**
- Android 5.0 (Lollipop) or higher
- USB cable for installation (or use wireless installation)
- USB debugging enabled

**Android Emulator:**
- Android Studio installed with AVD Manager
- At least one virtual device configured

---

## 🚀 Quick Start - Building Your First Android Development Build

### Step 1: Verify Project Configuration

Your project is already configured! Here's what's in place:

**app.json:**
```json
"android": {
  "package": "com.vibejournal.app",
  "permissions": [
    "android.permission.RECORD_AUDIO",
    "android.permission.INTERNET"
  ],
  "adaptiveIcon": {
    "foregroundImage": "./assets/adaptive-icon.png",
    "backgroundColor": "#ffffff"
  }
}
```

**eas.json:**
```json
"development": {
  "developmentClient": true,
  "distribution": "internal",
  "android": {
    "buildType": "apk"
  }
}
```

### Step 2: Build the Development APK

Run this command from your project root:

```bash
eas build --profile development --platform android
```

**What happens:**
- EAS will check your configuration
- If this is your first Android build, it will ask if you want EAS to generate a keystore (answer **Yes**)
- The build will be queued on EAS servers
- Build typically takes 10-20 minutes

**During the build:**
- You'll see a URL to monitor build progress
- You can safely close the terminal - the build continues on EAS servers
- You'll receive an email when the build completes

### Step 3: Download and Install the APK

Once the build completes:

**Method A: Direct Download on Device**
1. Open the build URL on your Android device's browser
2. Download the APK
3. Tap the downloaded file to install
4. Allow installation from unknown sources if prompted

**Method B: Download on Computer, Transfer to Device**
1. Download the APK from the EAS build URL
2. Connect your device via USB
3. Copy the APK to your device
4. Open a file manager on your device
5. Tap the APK to install

**Method C: ADB Install (Developer Method)**
```bash
# Download APK, then:
adb install path/to/your-app.apk

# If you have multiple devices:
adb devices  # List devices
adb -s DEVICE_ID install path/to/your-app.apk
```

---

## 🧪 Testing Your Development Build

### First Launch

1. **Open the Vibe Journal app** on your Android device
2. You'll see the Expo Dev Client interface
3. The app will show a list of recent dev servers and a URL input

### Connect to Development Server

**Method 1: Automatic Discovery (Same WiFi)**

1. On your computer, start the dev server:
```bash
npm start
```

2. On your Android device, the app should automatically detect the server
3. Tap on your computer's name/IP to connect

**Method 2: Manual URL Entry**

1. Start the dev server:
```bash
npm start
```

2. Note the URL shown (e.g., `exp://192.168.1.100:8081`)
3. In the dev client app, tap "Enter URL manually"
4. Enter the URL and connect

**Method 3: QR Code (Easiest)**

1. Start the dev server:
```bash
npm start
```

2. Press `s` to switch to "dev client" mode
3. Scan the QR code with your device's camera
4. It will open in the Vibe Journal dev app

---

## 🎛️ Development Workflow

### Making Changes

1. Keep the dev server running (`npm start`)
2. Make code changes in your editor
3. The app will automatically reload on your device
4. Press `r` in the terminal to manually reload

### Debugging

**Shake Menu:**
- Shake your device to open the developer menu
- Options:
  - Reload
  - Debug Remote JS (opens Chrome debugger)
  - Show Performance Monitor
  - Show Element Inspector

**Console Logs:**
- All `console.log()` statements appear in your terminal
- Use Chrome DevTools for advanced debugging

**Network Requests:**
- View network activity in the Metro bundler terminal
- Use React Native Debugger for detailed network inspection

---

## 📋 Testing Checklist

### Core Features to Test

- [ ] **App Launch** - Opens without crashes
- [ ] **Navigation** - All tabs work (Home, Record, Calendar, Insights, Wellness, Settings)
- [ ] **Audio Recording**
  - [ ] Permission prompt appears
  - [ ] Recording starts and stops
  - [ ] Audio playback works
  - [ ] Waveform displays (if implemented)
- [ ] **Database Operations**
  - [ ] Create new journal entries
  - [ ] View existing entries
  - [ ] Edit entries
  - [ ] Delete entries
  - [ ] Search functionality
- [ ] **Calendar View**
  - [ ] Monthly view displays
  - [ ] Entries show on correct dates
  - [ ] Date selection works
- [ ] **Insights Screen**
  - [ ] AI analysis displays (requires backend)
  - [ ] Stats and charts render
  - [ ] Mood tracking shows correctly
- [ ] **Wellness Features**
  - [ ] Guided exercises work
  - [ ] Mood logging functions
  - [ ] Streak tracking updates
- [ ] **Settings**
  - [ ] Theme toggle works
  - [ ] Preferences save correctly
  - [ ] App info displays

---

## 🔧 Troubleshooting

### Build Issues

**Problem: "Android package name must be unique"**
- Solution: The package name `com.vibejournal.app` is unique to your project. If you get this error, someone else might have used it. Change it in `app.json` under `android.package`.

**Problem: "Build failed with error"**
- Check the build logs on the EAS website
- Common issues:
  - Invalid `app.json` configuration
  - Missing dependencies
  - Asset issues (check all images exist)

**Problem: "Keystore error"**
- Let EAS generate the keystore automatically
- Don't worry about keystore management for development builds

### Installation Issues

**Problem: "App not installed"**
- Enable "Install unknown apps" for your browser/file manager
- Check if you have enough storage space
- Try uninstalling any previous version first

**Problem: "Parse error"**
- The APK might be corrupted - download again
- Ensure your Android version is 5.0 or higher
- Try installing via ADB

### Connection Issues

**Problem: "Cannot connect to dev server"**
- Ensure both device and computer are on the same WiFi network
- Check your computer's firewall isn't blocking port 8081
- Try entering the URL manually with your computer's IP
- On Windows, you might need to allow Metro bundler through Windows Firewall

**Problem: "Tunnel connection failed"**
- Start the dev server with tunnel:
```bash
npx expo start --tunnel
```
- This works even if you're on different networks

**Problem: "Red error screen on device"**
- Read the error message carefully
- Check the terminal for more details
- Common causes:
  - Syntax errors in code
  - Missing dependencies
  - Import errors

---

## 📱 Advanced: Multiple Build Profiles

### Preview Build (For Testing)

Build a standalone APK for testing without dev server:

```bash
eas build --profile preview --platform android
```

This creates an APK that:
- Doesn't require connection to dev server
- Uses preview environment variables
- Good for beta testing

### Production Build (For Release)

```bash
eas build --profile production --platform android
```

This creates an AAB (Android App Bundle) for:
- Google Play Store submission
- Optimized size and performance
- Production environment

---

## 🔄 Rebuilding

You only need to rebuild when:
- You add/change native dependencies
- You modify `app.json` or `eas.json`
- You update Expo SDK version

For regular code changes, just use the dev server with your existing development build.

### When to Rebuild

**Rebuild Required:**
- Adding new native modules (`expo-camera`, `expo-location`, etc.)
- Changing app permissions
- Modifying app icon or splash screen
- Updating app name or bundle identifier
- Changing native configuration

**Rebuild NOT Required:**
- JavaScript/TypeScript code changes
- Styling updates
- Adding React components
- Most logic changes

---

## 🎉 Next Steps

Once you have your development build working:

1. **Develop with confidence** - Test all native features on real device
2. **Iterate quickly** - Make changes and see them instantly
3. **Share with testers** - Send the APK to team members
4. **Prepare for production** - When ready, follow Android production guide

---

## 📚 Resources

- [Expo Development Builds](https://docs.expo.dev/develop/development-builds/introduction/)
- [EAS Build](https://docs.expo.dev/build/introduction/)
- [Android Device Setup](https://docs.expo.dev/workflow/android-studio-emulator/)
- [Debugging Guide](https://docs.expo.dev/debugging/runtime-issues/)

---

## 💡 Pro Tips

1. **Keep the dev build installed** - You rarely need to rebuild
2. **Use physical device** - Emulators can be slow and may not test all features
3. **Test audio thoroughly** - Recording is a core feature, test on real device
4. **Monitor battery and performance** - Check how app behaves in real conditions
5. **Test offline behavior** - See how app works without internet
6. **Different Android versions** - Test on various OS versions if possible

---

## 🆘 Getting Help

If you encounter issues:

1. Check the Expo documentation
2. Search Expo forums
3. Check EAS Build status page
4. Review build logs in detail
5. Ask in Expo Discord or Stack Overflow

---

**You're ready to build for Android! Run `eas build --profile development --platform android` to get started. 🚀**

