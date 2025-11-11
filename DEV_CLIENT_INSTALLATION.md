# Development Client Installation Guide

## ✅ Build Complete!

Your new development client with `expo-linear-gradient` has been built successfully!

**Build Details:**
- Build ID: `74112008-f34b-48f8-ab45-85a7b0fa2d7e`
- Platform: Android
- Build Type: APK
- Status: ✅ Ready for installation

## 📱 Installation Steps

### Option 1: Scan QR Code (Recommended)
1. Open the camera app on your Android device
2. Scan the QR code displayed in the terminal
3. Tap the notification to download the APK
4. Allow installation from unknown sources if prompted
5. Install the APK (replace the old dev client if it exists)

### Option 2: Direct Download Link
Visit this link on your Android device:
```
https://expo.dev/accounts/bisprashant92/projects/vibe-journal/builds/74112008-f34b-48f8-ab45-85a7b0fa2d7e
```

1. Tap "Download" on the build page
2. Open the downloaded APK
3. Allow installation from unknown sources if prompted
4. Install the APK (replace the old dev client)

## 🔗 Connect and Test

### Step 1: Start Metro Bundler
In your terminal, run:
```bash
npx expo start --clear --lan
```

**Flags explained:**
- `--clear`: Clears Metro bundler cache
- `--lan`: Uses LAN connection (allows device on same network to connect)

### Step 2: Connect Your Device
1. **Uninstall the old dev client** (if still installed) to avoid conflicts
2. **Open the new dev client** on your Android device
3. **Scan the QR code** shown in the Metro bundler terminal
   - OR manually enter the connection URL shown in the terminal

### Step 3: Verify Installation
✅ You should see:
- App loads without LinearGradient errors
- No "Native module not found" errors
- All screens render correctly with gradients

## 🐛 Troubleshooting

**If you still see LinearGradient errors:**
1. Make sure you uninstalled the old dev client completely
2. Clear Metro cache: `npx expo start --clear --lan`
3. Restart the dev client app on your device
4. Check that `expo-linear-gradient` is in `package.json` (✅ it is)

**If connection fails:**
1. Make sure your device and computer are on the same WiFi network
2. Try using `--tunnel` instead of `--lan`:
   ```bash
   npx expo start --clear --tunnel
   ```
3. Check firewall settings on your computer

**If build link doesn't work:**
- Check the EAS dashboard: https://expo.dev/accounts/bisprashant92/projects/vibe-journal/builds

## 📊 Build Information

- **Build Profile:** Development
- **Includes:** expo-linear-gradient native module
- **Platform:** Android
- **Distribution:** Internal APK

---

**Next Steps:**
1. ✅ Install the APK (scan QR or use download link)
2. ✅ Uninstall old dev client
3. ✅ Start Metro: `npx expo start --clear --lan`
4. ✅ Connect device and test!

