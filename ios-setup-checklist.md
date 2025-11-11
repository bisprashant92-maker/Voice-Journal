# iOS Production Setup - Quick Checklist

## ✅ Already Configured
- [x] Bundle Identifier: `com.vibejournal.app`
- [x] Expo Project: `631e306e-2b11-4f07-8ee8-0314299a4c72`
- [x] iOS permissions in app.json
- [x] EAS build profiles configured
- [x] Encryption compliance declaration

## 🔴 Action Required

### 1. Apple Developer Account (CRITICAL)
- [ ] Enroll at https://developer.apple.com/programs/ ($99/year)
- [ ] Get your **Apple Team ID** from Membership section
- [ ] Update `eas.json` line 54: Replace `YOUR_APPLE_TEAM_ID` with actual ID

### 2. App Store Connect
- [ ] Create new app at https://appstoreconnect.apple.com
- [ ] Use bundle ID: `com.vibejournal.app`
- [ ] Set SKU: `vibe-journal-001`

### 3. Assets (CRITICAL - App will be rejected without these)
- [ ] Create app icon: 1024x1024px PNG (no transparency)
  - Save to: `assets/icon.png`
  - Tool: Figma, Canva, or hire on Fiverr ($50-100)
  
- [ ] Test current splash screen or create new one
  - Current: `assets/splash-icon.png`

- [ ] Create screenshots (minimum 3, recommended 5-8):
  - 6.7" iPhone: 1290 × 2796px
  - Take screenshots from Simulator or real device
  - Add text overlays explaining features

### 4. Legal Documents (CRITICAL)
- [ ] Write and host Privacy Policy online
  - Use template from IOS_PRODUCTION_GUIDE.md
  - Host on: GitHub Pages, Notion, or Google Sites
  - Get the URL for App Store Connect

- [ ] Decide on Support URL:
  - GitHub repo: https://github.com/yourname/vibe-journal
  - Email: mailto:your@email.com
  - Or create simple support page

### 5. Configure Secrets
Run this command with your actual Gemini API key:
```bash
eas secret:create --scope project --name EXPO_PUBLIC_GEMINI_KEY --value "YOUR_KEY_HERE"
```

### 6. Build & Submit
```bash
# Step 1: Build for production
eas build --profile production --platform ios

# Step 2: Submit to App Store Connect
eas submit --platform ios --latest
```

### 7. Complete App Store Listing
- [ ] Upload screenshots
- [ ] Add app description (use template from guide)
- [ ] Add keywords: journal,diary,mood tracker,audio,meditation
- [ ] Set category: Health & Fitness
- [ ] Complete privacy questionnaire
- [ ] Add privacy policy URL
- [ ] Select build and submit for review

---

## Quick Command Reference

```bash
# Check you're logged in
eas whoami

# Set API key secret (IMPORTANT!)
eas secret:create --scope project --name EXPO_PUBLIC_GEMINI_KEY --value "YOUR_KEY"

# Build iOS production
eas build --profile production --platform ios

# Submit to App Store
eas submit --platform ios --latest

# Check build status
eas build:list --platform ios
```

---

## Estimated Timeline

- **Apple Developer Setup**: 1 day (account approval)
- **Asset Creation**: 2-4 hours (icon, screenshots)
- **Privacy Policy**: 1 hour (write and host)
- **First Build**: 30 minutes (EAS build time)
- **App Store Listing**: 1-2 hours (complete all fields)
- **Apple Review**: 24-48 hours (usually)

**Total**: ~1 week from start to approval

---

## Need Help?

1. **Read the full guide**: `IOS_PRODUCTION_GUIDE.md`
2. **Check EAS docs**: https://docs.expo.dev/submit/ios/
3. **Expo Discord**: https://chat.expo.dev
4. **App Store Guidelines**: https://developer.apple.com/app-store/review/guidelines/

---

## When You're Ready to Start

1. Get Apple Developer account ($99/year)
2. Update this checklist as you complete each item
3. Run commands in the order shown above
4. Test build on a real iOS device before submitting
5. Submit and wait for review!

**You got this! 🚀**

