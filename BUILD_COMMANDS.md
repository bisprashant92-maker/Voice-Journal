# iOS Production Build Commands

Copy and paste these commands in sequence once prerequisites are met.

## Prerequisites Checklist

Before running these commands, ensure:
- [ ] Apple Developer account enrolled ($99/year)
- [ ] Apple Team ID obtained from https://developer.apple.com/account
- [ ] `eas.json` updated with your Apple Team ID (line 54)
- [ ] App icon created and saved to `assets/icon.png`
- [ ] Gemini API key ready

---

## Step-by-Step Commands

### 1. Verify EAS Login
```bash
# Check if logged in
eas whoami

# If not logged in:
eas login
```

### 2. Update Apple Team ID (Do this manually first!)
```bash
# Open eas.json in your editor
# Find line 54: "appleTeamId": "YOUR_APPLE_TEAM_ID"
# Replace YOUR_APPLE_TEAM_ID with your actual Team ID
# Save the file
```

### 3. Configure Gemini API Secret
```bash
# Replace YOUR_GEMINI_KEY with your actual Gemini API key
eas secret:create --scope project --name EXPO_PUBLIC_GEMINI_KEY --value "YOUR_GEMINI_KEY"

# Verify it was created
eas secret:list
```

### 4. Build Production iOS App
```bash
# This will take 20-30 minutes
eas build --profile production --platform ios

# EAS will:
# - Ask for Apple ID credentials (first time only)
# - Create certificates automatically  
# - Build the .ipa file
# - Provide download URL when complete
```

### 5. Monitor Build Progress
```bash
# Check build status
eas build:list --platform ios

# Or visit in browser:
# https://expo.dev/accounts/bisprashant92/projects/vibe-journal/builds
```

### 6. Test Build (Optional but Recommended)
```bash
# After build completes, download .ipa from EAS dashboard
# Install on a real iOS device using:
# - Apple Configurator (Mac)
# - Xcode Devices window (Mac)
# - TestFlight (easier, see below)

# OR build for TestFlight first:
eas build --profile preview --platform ios
```

### 7. Submit to App Store
```bash
# Submit the latest build to App Store Connect
eas submit --platform ios --latest

# Or submit a specific build:
eas submit --platform ios --id [BUILD_ID]

# EAS will:
# - Ask for Apple ID credentials
# - Upload .ipa to App Store Connect
# - Confirm when processing completes
```

### 8. Complete App Store Connect
```bash
# After submission completes, go to:
# https://appstoreconnect.apple.com

# Complete the listing with content from APP_STORE_LISTING.md:
# - Upload screenshots
# - Add description
# - Add keywords
# - Add privacy policy URL
# - Select the uploaded build
# - Submit for review
```

---

## Alternative: Use Setup Script

For an interactive setup experience:

```bash
# Make script executable
chmod +x scripts/setup-ios-production.sh

# Run automated setup
bash scripts/setup-ios-production.sh
```

---

## Quick Reference: All Commands

```bash
# Login
eas login

# Check account
eas whoami

# Set secret
eas secret:create --scope project --name EXPO_PUBLIC_GEMINI_KEY --value "YOUR_KEY"

# List secrets
eas secret:list

# Build development
eas build --profile development --platform ios

# Build preview (TestFlight)
eas build --profile preview --platform ios

# Build production (App Store)
eas build --profile production --platform ios

# Clear cache and rebuild
eas build --clear-cache --profile production --platform ios

# List builds
eas build:list --platform ios

# Submit to App Store
eas submit --platform ios --latest

# View credentials
eas credentials

# Project info
eas project:info
```

---

## What to Do If Build Fails

### Error: "Invalid Apple Developer Account"
```bash
# Clear credentials and re-authenticate
eas credentials --platform ios
# Select "Remove credentials" then rebuild
```

### Error: "Bundle identifier already exists"
This is normal! EAS creates it on first build. Just continue.

### Error: "Provisioning profile expired"
```bash
# Clear cache and rebuild
eas build --clear-cache --profile production --platform ios
```

### Error: "Network timeout"
Just retry the same command - EAS will resume from where it left off.

### Error: "Gemini API key not found"
```bash
# Check if secret exists
eas secret:list

# If missing, create it:
eas secret:create --scope project --name EXPO_PUBLIC_GEMINI_KEY --value "YOUR_KEY"
```

---

## Build Time Estimates

- **Development build**: 15-25 minutes
- **Preview build**: 20-30 minutes  
- **Production build**: 20-30 minutes
- **Submit to App Store**: 5-15 minutes (upload + processing)
- **Apple Review**: 24-48 hours (typically)

---

## Next Steps After Successful Build

1. ✅ Build completes successfully
2. 📥 Download .ipa from EAS dashboard
3. 📱 Test on real iOS device (optional but recommended)
4. 🚀 Submit to App Store: `eas submit --platform ios --latest`
5. 📝 Complete App Store Connect listing
6. ⏳ Wait for Apple review (24-48 hours)
7. 🎉 Launch!

---

## Support

- **EAS Dashboard**: https://expo.dev/accounts/bisprashant92/projects/vibe-journal
- **EAS Docs**: https://docs.expo.dev/build/introduction/
- **Expo Discord**: https://chat.expo.dev
- **Apple App Store Connect**: https://appstoreconnect.apple.com

---

**Ready to build?** Start with command #1 and work your way down! 🚀

