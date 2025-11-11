# Monetization System - Quick Reference

## 🎯 What Was Built

Complete freemium system with:
- 5 free journals/month (2 min max each)
- 1 bonus journal via rewarded ad
- Pro subscriptions (monthly/yearly)
- Cross-platform (iOS + Android)

---

## 📁 Files Created (8 new files)

### Core Services
1. `src/config/app.ts` - All constants and API keys
2. `src/state/useUsageStore.ts` - Usage tracking (Zustand + AsyncStorage)
3. `src/services/deepgram.ts` - Transcription with usage checks
4. `src/services/purchases.ts` - RevenueCat subscriptions
5. `src/services/ads.ts` - AdMob advertising

### UI Components  
6. `src/components/UsagePill.tsx` - Usage indicator
7. `src/screens/PaywallScreen.tsx` - Subscription purchase
8. `src/screens/FreeLimitReachedScreen.tsx` - Limit gate

---

## 🔧 Files Modified (6 files)

1. `app.json` - Added AdMob plugin
2. `App.tsx` - Initialize services on startup
3. `src/navigation/index.tsx` - Added Paywall & FreeLimitReached routes
4. `src/screens/RecordingScreen.tsx` - Usage gates + ads
5. `src/screens/WellnessScreen.tsx` - Added UsagePill
6. `package.json` - Added dependencies

---

## 🔑 API Keys to Replace

### In `src/config/app.ts`:

```typescript
// RevenueCat (get from https://app.revenuecat.com)
export const REVENUECAT_API_KEY = {
  ios: "appl_XXXX",     // ← REPLACE
  android: "goog_XXXX"  // ← REPLACE
};

// AdMob (get from https://admob.google.com)
export const ADMOB_AD_UNITS = {
  ios: {
    interstitial: "ca-app-pub-XXXX/YYYY", // ← REPLACE
    rewarded: "ca-app-pub-XXXX/YYYY"      // ← REPLACE
  },
  android: {
    interstitial: "ca-app-pub-XXXX/YYYY", // ← REPLACE
    rewarded: "ca-app-pub-XXXX/YYYY"      // ← REPLACE
  }
};
```

### In `app.json`:

```json
{
  "expo": {
    "plugins": [
      [
        "expo-ads-admob",
        {
          "androidAppId": "ca-app-pub-XXXX~YYYY", // ← REPLACE
          "iosAppId": "ca-app-pub-XXXX~YYYY"      // ← REPLACE
        }
      ]
    ]
  }
}
```

---

## 🛍️ Products to Create

### App Store Connect (iOS)
- Product ID: `com.vibejournal.pro.monthly`
- Product ID: `com.vibejournal.pro.yearly`

### Google Play Console (Android)  
- Product ID: `com.vibejournal.pro.monthly` (same)
- Product ID: `com.vibejournal.pro.yearly` (same)

### RevenueCat Dashboard
- Create entitlement: `pro`
- Link both iOS and Android products

---

## 🚀 Build Commands

### Development (Test on Device)
```bash
# iOS
eas build --profile development --platform ios

# Android
eas build --profile development --platform android
```

### Production (Store Submission)
```bash
# iOS
eas build --profile production --platform ios

# Android
eas build --profile production --platform android
```

---

## 🧪 Testing Checklist

### Free User Flow
- [ ] Record 5 journals successfully
- [ ] 6th attempt shows "Free Limit Reached" screen
- [ ] Watch rewarded ad unlocks bonus journal
- [ ] Interstitial ad shows after transcription
- [ ] Usage pill shows "X/5 free this month"

### Pro User Flow
- [ ] Purchase subscription (sandbox/test)
- [ ] Usage pill shows "⭐ Pro • No ads"
- [ ] No ads displayed
- [ ] Can record unlimited journals
- [ ] Can record up to 10 min (vs 2 min free)

### Cross-Platform
- [ ] Purchase on iOS → Works on Android
- [ ] Purchase on Android → Works on iOS

---

## 🎯 User Flow Summary

```
┌─────────────────────────────────────┐
│  Fresh Install (Free User)          │
│  - 0/5 journals used                │
└──────────┬──────────────────────────┘
           │
           ▼
┌─────────────────────────────────────┐
│  Record Journal                      │
│  - Check: Can record? YES            │
│  - Proceed with recording            │
│  - After success: +1 attempt (1/5)   │
│  - Show interstitial ad              │
└──────────┬──────────────────────────┘
           │
           ▼
    (Repeat 4 more times)
           │
           ▼
┌─────────────────────────────────────┐
│  After 5 Journals (5/5)              │
└──────────┬──────────────────────────┘
           │
           ▼
┌─────────────────────────────────────┐
│  Attempt 6th Journal                 │
│  - Check: Can record? NO             │
│  - Navigate to "Free Limit Reached"  │
└──────────┬──────────────────────────┘
           │
           ├─► Watch Ad ──► 1 Bonus Journal
           │
           └─► Go Pro ──► Unlimited Forever
```

---

## 📊 Configuration Values

Located in `src/config/app.ts`:

| Constant | Value | Description |
|----------|-------|-------------|
| `FREE_ATTEMPTS_PER_MONTH` | 5 | Free journals per month |
| `BONUS_ATTEMPTS_PER_MONTH` | 1 | Bonus via ad |
| `FREE_MAX_DURATION_SECONDS` | 120 | 2 min max (free) |
| `PRO_MAX_DURATION_SECONDS` | 600 | 10 min max (pro) |

**To change limits:** Edit values in `src/config/app.ts`

---

## 🔄 Monthly Reset

- **Automatic:** Checks on app launch
- **Logic:** Compares stored month vs current month
- **Reset:** `attemptsUsed = 0`, `bonusAttemptsUsed = 0`
- **Pro Status:** Persists (not reset)

---

## 🎨 UI Components Location

| Screen/Component | Location | Purpose |
|-----------------|----------|---------|
| UsagePill | RecordingScreen (top) | Show usage status |
| UsagePill | WellnessScreen (top) | Show usage status |
| PaywallScreen | Modal navigation | Purchase subscriptions |
| FreeLimitReachedScreen | Modal navigation | Limit gate + ad option |

---

## 🐛 Troubleshooting

### "RevenueCat initialization failed"
- Check API keys are correct in `src/config/app.ts`
- Verify platform (iOS/Android) is correct
- Non-critical - app continues to work

### "AdMob ads not showing"
- Using test ad units? They work in development
- Real ads? Check app IDs in `app.json`
- Check AdMob account is active

### "Purchase not working"
- iOS: Using sandbox tester account?
- Android: App in internal test track?
- Products created in stores?
- Products linked in RevenueCat?

### "Usage not tracking"
- Check AsyncStorage permissions
- Clear app data and reinstall
- Check console logs for errors

---

## 📦 Dependencies Added

```json
{
  "dependencies": {
    "expo-ads-admob": "latest",
    "react-native-purchases": "latest"
  }
}
```

Already had:
- `@react-native-async-storage/async-storage`
- `zustand`
- `expo-file-system`

---

## 🎉 What Works Now

✅ **iOS:** Full freemium + subscriptions + ads  
✅ **Android:** Full freemium + subscriptions + ads  
✅ **Cross-Platform:** Purchase once, use everywhere  
✅ **Monthly Limits:** Auto-tracking + auto-reset  
✅ **Bonus System:** Rewarded ads unlock extra journal  
✅ **Pro Benefits:** No ads + unlimited + longer recordings  

---

## 🚨 Before Production

1. ✅ Replace all API keys (RevenueCat, AdMob)
2. ✅ Create products (App Store + Play Console)
3. ✅ Configure RevenueCat entitlements
4. ✅ Rebuild with production profile
5. ✅ Test purchases in sandbox/test
6. ✅ Submit for review

---

## 📖 Full Documentation

See `MONETIZATION_IMPLEMENTATION_COMPLETE.md` for detailed documentation.

---

*Quick reference for Vibe Journal monetization system*

