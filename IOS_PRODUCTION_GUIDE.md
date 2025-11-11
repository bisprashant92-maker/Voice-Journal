# 🍎 iOS Production Build Guide for Vibe Journal

## Prerequisites Checklist

### Required Accounts & Access
- [ ] **Apple Developer Account** ($99/year)
  - Sign up at: https://developer.apple.com/programs/
  - Must be enrolled in Apple Developer Program
  - Verify enrollment status in App Store Connect

- [ ] **Expo Account** 
  - ✅ Already configured: `bisprashant92`
  - ✅ Project ID: `631e306e-2b11-4f07-8ee8-0314299a4c72`

### Required Information
- [ ] **Apple Team ID** (found in Apple Developer account)
- [ ] **Bundle Identifier**: ✅ Already set to `com.vibejournal.app`
- [ ] **Gemini API Key** (for AI features)
- [ ] **App Store Connect Access**

---

## Step 1: Apple Developer Account Setup

### 1.1 Get Your Apple Team ID

1. Go to https://developer.apple.com/account
2. Sign in with your Apple ID
3. Navigate to "Membership" section
4. Find your **Team ID** (format: `ABC1234567`)
5. Copy this ID for the next step

### 1.2 Configure App Store Connect

1. Go to https://appstoreconnect.apple.com
2. Click "My Apps" → "+" → "New App"
3. Fill in:
   - **Platform**: iOS
   - **Name**: Vibe Journal
   - **Primary Language**: English
   - **Bundle ID**: Select `com.vibejournal.app` (will be auto-created by EAS)
   - **SKU**: `vibe-journal-001`
   - **User Access**: Full Access

---

## Step 2: Configure EAS for iOS Production

### 2.1 Update eas.json with Apple Team ID

```bash
# Open eas.json and update the appleTeamId field in submit.production.ios
```

Replace `YOUR_APPLE_TEAM_ID` with your actual Team ID from Step 1.1

### 2.2 Set Up Secrets for Production Build

Your Gemini API key should NOT be committed to git. Store it as an EAS secret:

```bash
# Set the Gemini API key as a secret
eas secret:create --scope project --name EXPO_PUBLIC_GEMINI_KEY --value "YOUR_GEMINI_API_KEY_HERE"

# Verify it was created
eas secret:list
```

### 2.3 Configure iOS Credentials

EAS can manage your certificates and provisioning profiles automatically:

```bash
# Login to your Apple account when prompted
eas build --platform ios --profile production

# EAS will:
# 1. Ask for your Apple ID credentials
# 2. Create/update certificates automatically
# 3. Create/update provisioning profiles
# 4. Store them securely in EAS servers
```

**Manual Option**: If you prefer to manage certificates yourself:
```bash
eas credentials
# Then follow prompts to upload your own certificates
```

---

## Step 3: Prepare App Assets

### 3.1 App Icon (REQUIRED)

Create a **1024x1024px** PNG icon:
- No alpha channel (fully opaque)
- No rounded corners (iOS adds them automatically)
- Save as: `assets/icon.png`

**Design Guidelines**:
- Simple, recognizable at small sizes
- Use your brand colors (Cozy Cabin theme)
- Consider a microphone or journal book icon
- Test visibility on both light and dark backgrounds

### 3.2 Splash Screen (REQUIRED)

Your splash screen is currently set to `assets/splash-icon.png`:
- Should be simple and centered
- Background color: `#ffffff` (currently set)
- Will be resized for different devices

### 3.3 App Store Screenshots (REQUIRED)

You'll need screenshots for:
- **6.7" Display (iPhone 15 Pro Max)**: 1290 × 2796px
- **6.5" Display (iPhone 14 Plus)**: 1284 × 2778px  
- **5.5" Display (iPhone 8 Plus)**: 1242 × 2208px

**Minimum**: 3-8 screenshots per size class

**Tips**:
- Show key features: Recording, Insights, Search, Calendar
- Add text overlays explaining features
- Use bright, engaging colors
- Tools: Figma, Sketch, or screenshot from Simulator

---

## Step 4: App Store Listing Content

### 4.1 App Description (REQUIRED)

Draft your App Store description (max 4000 characters):

```
🎙️ Your Voice, Your Story, Your Sanctuary

Vibe Journal is a mindful audio journaling app that helps you capture your thoughts, track your moods, and gain insights into your emotional journey.

✨ KEY FEATURES:

🎤 Easy Voice Recording
• Quick audio capture with pause/resume
• Beautiful waveform visualization
• Secure local storage on your device

🧠 AI-Powered Insights
• Smart summaries of your thoughts
• Automatic topic extraction
• Sentiment analysis to track your mood

📊 Track Your Journey
• Mood trends over time
• Topic analysis and patterns
• Beautiful analytics dashboard

🔍 Find What Matters
• Search by text, mood, or tags
• Date range filtering
• Quick navigation to past entries

🎨 Beautiful & Private
• Gorgeous "Cozy Cabin" theme
• Seamless light/dark mode
• 100% private - all data stored locally
• No cloud sync, no tracking

PRIVACY FIRST:
Your journal entries stay on your device. AI insights are optional and only process text (never audio). No analytics, no tracking, no third parties.

Perfect for:
• Daily reflection and gratitude
• Mental health tracking
• Creative brainstorming
• Memory preservation
• Therapy supplement

Start your journaling journey today! 🌟
```

### 4.2 Keywords (REQUIRED)

Max 100 characters, comma-separated:

```
journal,diary,mood tracker,audio,voice notes,meditation,mental health,mindfulness,AI,insights
```

### 4.3 Privacy Policy (REQUIRED)

Create a privacy policy and host it online. Basic template:

```markdown
# Privacy Policy for Vibe Journal

**Effective Date**: [Date]

## Data Collection
Vibe Journal stores all your journal entries locally on your device. We do not collect, transmit, or store any personal data on our servers.

## Third-Party Services
- **Google Gemini AI**: When you request AI insights, only your transcribed text (not audio) is sent to Google's Gemini API for processing. See Google's privacy policy: https://policies.google.com/privacy

## Data Storage
- All audio recordings are stored locally on your device
- Journal entries are stored in a local SQLite database
- No cloud backup or synchronization

## Permissions
- **Microphone**: Required for recording audio journals
- **Storage**: Required for saving audio files

## Your Rights
You can export or delete all your data at any time from the Settings screen.

## Contact
[Your email or support contact]
```

**Where to host**:
- GitHub Pages (free)
- Your personal website
- Notion (public page)
- Google Sites

### 4.4 Support URL (REQUIRED)

Provide a support URL:
- Personal website
- GitHub repository
- Email link (mailto:your@email.com)

### 4.5 Marketing URL (Optional)

Landing page for your app (can be same as support URL)

---

## Step 5: Build for Production

### 5.1 Pre-Build Checklist

- [ ] Apple Team ID configured in `eas.json`
- [ ] Gemini API key stored as EAS secret
- [ ] App icon finalized (1024x1024px)
- [ ] Splash screen finalized
- [ ] Code tested locally
- [ ] All git changes committed

### 5.2 Build the Production iOS App

```bash
# Make sure you're logged into EAS
eas whoami

# If not logged in:
eas login

# Clear cache (recommended for first production build)
eas build --clear-cache --profile production --platform ios

# Or without cache clear:
eas build --profile production --platform ios
```

**What happens during build**:
1. EAS asks for your Apple ID credentials (first time only)
2. Validates bundle identifier
3. Creates/updates certificates and provisioning profiles
4. Uploads your code to EAS servers
5. Builds the .ipa file on macOS cloud machines
6. Typically takes 15-30 minutes

**Monitor progress**:
```bash
# View build logs in terminal or:
# Visit: https://expo.dev/accounts/bisprashant92/projects/vibe-journal/builds
```

### 5.3 Build Output

Once complete, you'll get:
- ✅ **IPA file** - Ready for App Store submission
- ✅ **Build ID** - For tracking and reference
- ✅ **Download URL** - To download the IPA manually

---

## Step 6: Submit to App Store

### 6.1 Automatic Submission (Recommended)

```bash
# Submit the latest production build
eas submit --platform ios --latest

# Or submit a specific build
eas submit --platform ios --id [BUILD_ID]
```

**EAS will**:
1. Ask for Apple ID credentials (if not cached)
2. Upload the IPA to App Store Connect
3. Process the build (5-15 minutes)
4. Show confirmation when complete

### 6.2 Manual Submission (Alternative)

If you prefer manual control:

1. Download the .ipa from EAS Dashboard
2. Open **Transporter** app (Mac) or **Xcode**
3. Sign in with Apple ID
4. Drag and drop the .ipa file
5. Wait for upload to complete

### 6.3 Complete App Store Connect Setup

1. Go to https://appstoreconnect.apple.com
2. Select "Vibe Journal" app
3. Navigate to "App Store" tab
4. Fill in all required fields:

**Version Information**:
- Screenshots (upload for all required sizes)
- Promotional text (170 chars max)
- Description (from Step 4.1)
- Keywords (from Step 4.2)
- Support URL
- Marketing URL (optional)

**General App Information**:
- Privacy Policy URL ⚠️ REQUIRED
- Category: Health & Fitness > Meditation
- Secondary Category: Lifestyle > Self Improvement
- Content Rights: (declare if you have any)

**App Privacy**:
- Fill out privacy questionnaire
- Indicate that data is not collected
- Mention optional AI processing

**Pricing and Availability**:
- Price: Free (or set price)
- Availability: All countries (or select specific ones)

**Age Rating**:
- Complete questionnaire
- Likely rating: 4+

5. Under "Build", select your uploaded build
6. Click "Add for Review"
7. Submit for Review

---

## Step 7: App Review Process

### 7.1 What to Expect

**Timeline**:
- Initial Review: 24-48 hours typically
- Resubmission (if rejected): 24 hours typically
- Expedited Review: Possible in emergencies

**Common Review Focus**:
- App functionality matches description
- Privacy policy is accurate
- Permissions are clearly explained
- App doesn't crash or hang
- UI is polished and intuitive

### 7.2 Potential Issues & Solutions

**Issue**: "App crashes on launch"
- **Solution**: Test on real iOS device before submitting
- **Prevention**: Use TestFlight beta testing

**Issue**: "Privacy policy doesn't match app behavior"
- **Solution**: Clearly state Gemini API usage
- **Solution**: Emphasize local-first storage

**Issue**: "Microphone permission not clearly explained"
- **Solution**: Already handled in `app.json` infoPlist

**Issue**: "App requires features not available in all regions"
- **Solution**: Vibe Journal should work worldwide

### 7.3 Responding to Rejection

If rejected:
1. Read rejection reason carefully
2. Ask for clarification in Resolution Center if needed
3. Fix the issue in your code
4. Rebuild: `eas build --profile production --platform ios`
5. Resubmit: `eas submit --platform ios --latest`

---

## Step 8: Post-Approval Launch

### 8.1 Release Options

After approval, you can:
- **Immediately**: Goes live automatically
- **Manual**: You click "Release" when ready
- **Scheduled**: Release on specific date/time

Configure in App Store Connect > Version > Release Options

### 8.2 Monitoring & Analytics

**App Store Connect Analytics**:
- Downloads and updates
- Crashes and diagnostics
- User ratings and reviews

**Respond to Reviews**:
- Reply to user feedback (good and bad)
- Shows you care about users
- Can improve ratings over time

### 8.3 Phased Release (Recommended)

Enable "Phased Release" for safer rollout:
- Day 1: 1% of users
- Day 7: 100% of users
- Can pause if critical bugs found

---

## Quick Reference Commands

```bash
# Check EAS login status
eas whoami

# View project status
eas project:info

# Check stored secrets
eas secret:list

# Build production iOS
eas build --profile production --platform ios

# Submit to App Store
eas submit --platform ios --latest

# Check build status
eas build:list --platform ios

# View credentials
eas credentials

# Update app version
# (Edit app.json version field, then rebuild)
```

---

## Troubleshooting

### Build Fails: "Invalid Apple Credentials"

```bash
# Clear cached credentials
eas credentials --platform ios
# Select "Remove credentials" then rebuild
```

### Build Fails: "Bundle Identifier Already Exists"

This is normal! Apple creates it automatically on first build. Continue with the build.

### Submit Fails: "Missing Compliance"

Add to `app.json`:
```json
"ios": {
  "infoPlist": {
    "ITSAppUsesNonExemptEncryption": false
  }
}
```
✅ Already configured in your app!

### "Gemini API Key Not Found in Production"

```bash
# Verify secret exists
eas secret:list

# If missing, create it:
eas secret:create --scope project --name EXPO_PUBLIC_GEMINI_KEY --value "your_key"
```

---

## Cost Breakdown

### One-Time Costs:
- **Google Play**: $25 (one-time developer registration)

### Annual Costs:
- **Apple Developer**: $99/year (REQUIRED for iOS)
- **EAS Build**: Free tier includes 30 builds/month
  - Premium: $29/month for unlimited builds (only if needed)

### Optional Services:
- **Domain for Privacy Policy**: $10-15/year (optional, can use free hosting)
- **App Icon Design**: $50-500 (if hiring designer)

---

## Support & Resources

### Official Documentation:
- **EAS Build iOS**: https://docs.expo.dev/build/setup/#ios
- **EAS Submit**: https://docs.expo.dev/submit/ios/
- **App Store Guidelines**: https://developer.apple.com/app-store/review/guidelines/

### Helpful Links:
- **EAS Dashboard**: https://expo.dev/accounts/bisprashant92/projects/vibe-journal
- **App Store Connect**: https://appstoreconnect.apple.com
- **Apple Developer Portal**: https://developer.apple.com/account

### Community Support:
- **Expo Discord**: https://chat.expo.dev
- **Expo Forums**: https://forums.expo.dev
- **Stack Overflow**: Tag `expo` or `react-native`

---

## Next Steps

1. ✅ Read this guide completely
2. ⏳ **[START HERE]** Get Apple Developer account and Team ID
3. ⏳ Update `eas.json` with your Apple Team ID
4. ⏳ Create/finalize app icon (1024x1024px)
5. ⏳ Set Gemini API key as EAS secret
6. ⏳ Build production version
7. ⏳ Create privacy policy and host online
8. ⏳ Submit to App Store Connect
9. ⏳ Complete App Store listing
10. ⏳ Submit for review
11. ⏳ Launch! 🚀

---

**Ready to get started?** Begin with **Step 1** and work through each section. Feel free to reach out for support if you hit any roadblocks!

**Good luck with your launch! 🎉**

