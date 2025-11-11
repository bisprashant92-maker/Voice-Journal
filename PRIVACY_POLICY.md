# Privacy Policy for Vibe Journal

**Effective Date**: January 1, 2025  
**Last Updated**: January 1, 2025

## Introduction

Vibe Journal ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how the Vibe Journal mobile application (the "App") handles your information.

## Our Privacy Philosophy

**Vibe Journal is a privacy-first application.** We believe your thoughts and feelings are deeply personal and should remain private. The App is designed to work entirely on your device, with no cloud storage or data collection.

## Data We DO NOT Collect

We do not collect, transmit, store, or sell any of the following:

- ❌ Your journal entries
- ❌ Audio recordings
- ❌ Personal information
- ❌ Device identifiers
- ❌ Usage analytics
- ❌ Crash reports
- ❌ Location data
- ❌ Contacts
- ❌ Photos or media from your device

## How Your Data is Stored

### Local Storage Only
All of your journal entries, audio recordings, and personal data are stored exclusively on your device using:
- Local SQLite database
- Device file system
- No cloud synchronization
- No remote backups

### Your Data, Your Control
You have complete control over your data:
- **Export**: Export all your data as JSON from the Settings screen
- **Delete**: Delete individual entries or all data at any time
- **Backup**: Your data is backed up only through your device's operating system backup (iCloud, iTunes, etc.)

## Third-Party Services

### Deepgram AI (Optional)
Vibe Journal includes an **optional** AI-powered transcription and insights feature. This feature is:
- ✅ **Opt-in only**: Only activated when you record an entry or explicitly tap "Generate Insights"
- ✅ **Audio transcription**: Audio recordings are sent to Deepgram for transcription (never stored permanently)
- ✅ **Text insights**: When generating insights, only your transcribed text is processed (never audio)
- ✅ **No permanent storage**: Deepgram processes the audio/text and returns results; we do not store transcripts on their servers
- ✅ **Temporary**: The API requests are processed and immediately discarded

**What Deepgram Receives**:
- When you record an entry, audio files are sent to Deepgram's transcription API for processing
- When you request AI insights, we send only the text transcript for analysis
- See Deepgram's privacy policy: https://deepgram.com/legal/privacy-policy
- Deepgram API Terms: https://deepgram.com/legal/terms-of-service

**What Deepgram Does NOT Receive**:
- Your name or personal information  
- Device identifiers (except what's automatically included in API requests)
- Journal entries you don't explicitly process

### Other Third-Party Services
Vibe Journal also integrates with:
- **RevenueCat**: For subscription management (iOS and Android). See RevenueCat privacy policy: https://www.revenuecat.com/privacy

Vibe Journal does NOT integrate with analytics platforms, advertising networks, or social media platforms.

## Permissions

### Microphone Access
- **Why**: Required to record audio journal entries
- **When**: Only when you actively record an entry
- **Storage**: Audio saved locally on your device only

### Storage Access
- **Why**: To save and retrieve journal entries and audio files
- **When**: Whenever you create or access entries
- **Storage**: All files remain on your device

### Internet Access (Optional)
- **Why**: Only for optional AI insights feature
- **When**: Only when you tap "Generate Insights"
- **What's Sent**: Only text transcripts (never audio)

## Children's Privacy

Vibe Journal does not knowingly collect any information from children under the age of 13. The App is designed for users aged 13 and above. If you believe a child under 13 has provided information through the App, please contact us immediately.

## Data Security

While we do not collect your data, we take reasonable measures to ensure your local data is secure:
- Local encryption via iOS/Android operating system
- Secure SQLite database storage
- No network transmission of sensitive data (except optional AI feature)
- Regular security updates

## Your Rights

Because your data never leaves your device, you have complete control:
- **Access**: View all your entries anytime in the App
- **Export**: Export all data as JSON from Settings
- **Delete**: Delete individual entries or all data
- **Modify**: Edit transcripts and metadata
- **No Account**: No account creation, no passwords, no login

## International Users

Vibe Journal works offline and stores all data locally, regardless of your location. The optional AI insights feature routes through Google's global API infrastructure.

If you are located in the European Economic Area (EEA), United Kingdom, or Switzerland, you have certain data protection rights, although these are limited since we do not collect your data.

## Changes to This Privacy Policy

We may update this Privacy Policy from time to time to reflect changes in the App or legal requirements. We will notify you of any material changes by:
- Updating the "Last Updated" date
- Displaying a notice in the App (for significant changes)

Continued use of the App after changes constitutes acceptance of the updated Privacy Policy.

## California Privacy Rights (CCPA)

If you are a California resident, you have certain rights regarding your personal information. However, because Vibe Journal does not collect personal information, these rights are not applicable. We do not:
- Sell your personal information
- Share your personal information with third parties (except optional AI processing)
- Collect personal information for commercial purposes

## Contact Us

If you have questions or concerns about this Privacy Policy or how the App handles your information, please contact us at:

**Email**: [YOUR_EMAIL@example.com]  
**Support**: [YOUR_SUPPORT_URL]  
**GitHub**: [YOUR_GITHUB_REPO]

## Summary

**In Plain English**:
- ✅ Your data stays on your phone
- ✅ We don't collect, see, or store your information
- ✅ Optional AI feature only sends text transcripts (never audio)
- ✅ You can export or delete everything anytime
- ✅ No ads, no tracking, no analytics
- ✅ Your journal is truly private

---

## Technical Details for Transparency

### Data Flow Diagram

```
Journal Entry Creation:
┌─────────────┐
│   You speak │
└──────┬──────┘
       │
       v
┌────────────────────┐
│  Audio Recording   │
│  (expo-av library) │
└──────┬─────────────┘
       │
       v
┌───────────────────────────┐
│  Saved to Local Storage   │
│  (Device File System)     │
└───────────────────────────┘

Audio Transcription:
┌──────────────────┐
│  You record audio │
└────────┬─────────┘
         │
         v
┌───────────────────────┐
│  Send to Deepgram API  │
│  (HTTPS, audio only)   │
└────────┬───────────────┘
         │
         v
┌──────────────────────────┐
│  Receive Transcript      │
│  (text transcription)    │
└────────┬─────────────────┘
         │
         v
┌──────────────────────────┐
│  Save to Local SQLite    │
│  (only on your device)   │
└──────────────────────────┘

Optional AI Insights:
┌──────────────────┐
│  You tap button  │
└────────┬─────────┘
         │
         v
┌───────────────────────┐
│  Read Text Transcript │
│  (from local SQLite)  │
└────────┬──────────────┘
         │
         v
┌────────────────────────┐
│  Process Locally        │
│  (sentiment, topics)    │
└────────┬───────────────┘
         │
         v
┌──────────────────────────┐
│  Save to Local SQLite    │
│  (only on your device)   │
└──────────────────────────┘
```

### Open Source
Consider open-sourcing the App on GitHub to demonstrate our privacy commitment and allow community security audits.

---

**Thank you for trusting Vibe Journal with your thoughts and reflections.**

*Last updated: [DATE]*

