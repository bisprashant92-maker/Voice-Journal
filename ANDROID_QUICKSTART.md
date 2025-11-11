# Android Development Build - Quick Start

## 🚀 Build in 3 Steps

### 1. Install EAS CLI (if not already installed)

```bash
npm install -g eas-cli
eas login
```

### 2. Build Development APK

```bash
eas build --profile development --platform android
```

**First time?** EAS will ask about generating a keystore - answer **Yes**.

⏱️ Build takes **10-20 minutes**. You'll get a URL to monitor progress.

### 3. Install on Your Device

Once build completes, you'll get a download link:

**Option A:** Open the link on your Android device → Download → Install

**Option B:** Download on computer → Transfer via USB → Install

**Option C:** Use ADB:
```bash
adb install downloaded-app.apk
```

---

## 🎮 Using the Development Build

### Start Dev Server

```bash
npm start
```

### Connect on Device

1. Open **Vibe Journal** app on your Android device
2. Your computer should appear automatically (if on same WiFi)
3. Tap to connect

**Or scan QR code:**
- Press `s` in terminal to switch to dev client mode
- Scan QR with device camera

---

## 🧪 Test Core Features

- Audio recording and playback
- Creating/editing journal entries  
- Calendar view
- Mood tracking
- Navigation between screens
- Database operations

---

## 🔄 When to Rebuild

**Only rebuild when:**
- Adding new native packages
- Changing `app.json` or `eas.json`
- Modifying permissions or icons

**Don't rebuild for:**
- Regular code changes (just use dev server!)

---

## 🆘 Common Issues

**Can't connect to dev server?**
```bash
npx expo start --tunnel
```

**Installation blocked?**
- Enable "Install unknown apps" in Android settings

**Build failed?**
- Check the build logs at the EAS URL
- Verify `app.json` is valid JSON

---

## 📚 Full Documentation

See `ANDROID_DEVELOPMENT_GUIDE.md` for detailed instructions and troubleshooting.

---

**Ready to build? Run this now:**
```bash
eas build --profile development --platform android
```

