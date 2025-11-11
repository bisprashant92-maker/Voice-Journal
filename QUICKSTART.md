# 🚀 Quick Start Guide

Get Vibe Journal up and running in 5 minutes!

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Configure API Key (Optional)

For AI insights, you'll need a Google Gemini API key:

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a free API key
3. Create a `.env` file in the project root:

```bash
EXPO_PUBLIC_GEMINI_KEY=your_actual_api_key_here
```

> **Note**: The app works without an API key, but AI insights will show mock data.

## Step 3: Start the App

```bash
npm start
```

Then:
- Press `i` for iOS Simulator
- Press `a` for Android Emulator  
- Scan QR code with Expo Go app on your phone

## Step 4: Record Your First Entry

1. Tap the **🎙️** button
2. Tap the red microphone to record
3. Speak for 10-20 seconds
4. Tap the ✓ checkmark
5. Done! Your entry is saved

## Step 5: Generate AI Insights

1. Open your entry
2. Edit the transcript if needed
3. Tap **"Generate"** button
4. View your AI-generated summary!

## Troubleshooting

### Microphone Permission Error
- **iOS**: Settings → Privacy → Microphone → Expo Go → Enable
- **Android**: Settings → Apps → Expo Go → Permissions → Microphone → Allow

### Database Not Initializing
- Clear app data and restart
- Check console for errors: `npx expo start`

### API Key Not Working
- Make sure `.env` file is in project root
- Restart the development server after adding the key
- Verify the key at [AI Studio](https://makersuite.google.com/app/apikey)

## Next Steps

- Explore the **Insights** tab to see mood trends
- Use **Search** to find entries by mood or text
- Check **Settings** to export your data

## Need Help?

- Check the main [README.md](./README.md) for detailed documentation
- Review the code comments for implementation details
- Open an issue on GitHub

---

Happy journaling! 📖✨

