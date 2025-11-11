# 🎙️ Vibe Journal

Your personal audio journaling companion with AI-powered insights. Record your thoughts, reflect on your journey, and discover patterns in your emotional landscape.

## ✨ Features

- 🎤 **Audio Recording**: High-quality audio recording with real-time duration tracking
- 📝 **Transcription**: Edit and manage transcripts of your journal entries
- 🤖 **AI Insights**: Get summaries, topic extraction, and sentiment analysis powered by Deepgram
- 📊 **Analytics**: Track mood trends, top topics, and journaling streaks
- 🔍 **Search & Filter**: Find entries by text, mood, tags, or date range
- 🎨 **Cozy Cabin Theme**: Beautiful warm color palette with light/dark mode support
- 💾 **Local Storage**: All data stored locally with SQLite (privacy-first)
- 📤 **Export**: Export your journal as JSON

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm/pnpm
- Expo CLI (`npm install -g expo-cli`)
- iOS Simulator (Mac) or Android Emulator, or Expo Go app on your phone

### Installation

1. **Clone the repository**
   ```bash
   cd VibeJournal
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   pnpm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and add your Deepgram API key:
   - Get an API key from [Deepgram](https://deepgram.com)
   - Add it to `.env`: `EXPO_PUBLIC_DEEPGRAM_KEY=your_actual_key_here`
   - The Deepgram API key is also configured in `app.json` for production builds

4. **Start the development server**
   ```bash
   npm start
   # or
   pnpm start
   ```

5. **Run on your device**
   - Press `i` for iOS Simulator
   - Press `a` for Android Emulator
   - Scan the QR code with Expo Go app

## 🏗️ Production Builds

### Prerequisites for Production

1. **Install EAS CLI**
   ```bash
   npm install -g eas-cli
   ```

2. **Login to Expo**
   ```bash
   eas login
   ```

3. **Configure your project**
   ```bash
   eas build:configure
   ```

### Building for Development (with native modules)

```bash
# Build development client for iOS
eas build --profile development --platform ios

# Build development client for Android
eas build --profile development --platform android
```

Install the development build on your device, then run:
```bash
npm start --dev-client
```

### Building for Production

```bash
# Build for iOS App Store
eas build --profile production --platform ios

# Build for Google Play Store
eas build --profile production --platform android

# Build for both platforms
eas build --profile production --platform all
```

### Preview Builds (APK for testing)

```bash
# Create APK for easy distribution to testers
eas build --profile preview --platform android
```

### Submitting to App Stores

```bash
# Submit to Apple App Store
eas submit --platform ios

# Submit to Google Play Store
eas submit --platform android
```

### Environment Variables

For production builds, set secrets in EAS:
```bash
eas secret:create --scope project --name EXPO_PUBLIC_DEEPGRAM_KEY --value your_key_here
```

## 📱 Usage

### Recording an Entry

1. Tap the **🎙️ FAB button** on the Home screen
2. Tap the red microphone to start recording
3. Speak naturally - your thoughts are being captured
4. Tap the checkmark when done
5. Your entry is automatically saved!

### Generating AI Insights

1. Open any entry
2. Add or edit the transcript
3. Tap **"Generate"** in the AI Insights section
4. Get instant summary, topics, and sentiment analysis

### Exploring Your Journey

- **Home**: View all entries with preview and quick stats
- **Search**: Filter by text, mood, or browse by date
- **Insights**: See mood trends, top topics, and weekly activity
- **Settings**: Configure AI, export data, manage storage

## 🛠️ Tech Stack

- **Framework**: React Native with Expo SDK 54
- **Navigation**: React Navigation (Native Stack + Bottom Tabs)
- **State Management**: Zustand
- **Database**: Expo SQLite
- **Audio**: Expo AV
- **AI**: Deepgram API for transcription and insights
- **Styling**: Custom Cozy Cabin theme with TypeScript

## 📂 Project Structure

```
VibeJournal/
├── src/
│   ├── components/      # Reusable UI components
│   │   ├── EntryCard.tsx
│   │   ├── MoodChip.tsx
│   │   ├── TagChip.tsx
│   │   ├── StatCard.tsx
│   │   └── WaveformStub.tsx
│   ├── constants/       # Theme and constants
│   │   └── theme.ts
│   ├── db/             # SQLite database logic
│   │   └── index.ts
│   ├── navigation/     # Navigation configuration
│   │   └── index.tsx
│   ├── screens/        # Screen components
│   │   ├── HomeScreen.tsx
│   │   ├── RecordingScreen.tsx
│   │   ├── EntryScreen.tsx
│   │   ├── InsightsScreen.tsx
│   │   ├── SearchScreen.tsx
│   │   └── SettingsScreen.tsx
│   ├── services/       # External services
│   │   └── ai.ts
│   ├── store/          # Zustand state management
│   │   └── useEntries.ts
│   └── types/          # TypeScript types
│       └── index.ts
├── App.tsx             # App entry point
└── package.json
```

## 🎨 Theme

Vibe Journal uses a **Cozy Cabin** color palette:

- **Primary**: Saddle Brown (#8B4513)
- **Secondary**: Chocolate (#D2691E)
- **Accent**: Goldenrod (#DAA520)
- **Background**: Cornsilk (#FFF8DC)

The theme automatically adapts to light/dark mode based on system preferences.

## 🔒 Privacy

- **All data stored locally** on your device using SQLite
- **No cloud sync** (by default) - your journal is completely private
- **Optional AI**: AI features (transcription & insights) require a Deepgram API key but you control when to use them
- **Export anytime**: Full data export in JSON format

## 🚧 Roadmap

- [ ] Cloud transcription service
- [ ] On-device speech-to-text (iOS)
- [ ] Voice activity detection
- [ ] Rich text editor for transcripts
- [ ] Custom tags and categories
- [ ] Backup & restore
- [ ] More chart visualizations
- [ ] Mood calendar view
- [ ] Reminders & notifications

## 📝 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

## 💬 Support

If you have questions or need help:
- Open an issue on GitHub
- Check the Expo documentation
- Review the inline code comments

## 🙏 Acknowledgments

- Built with [Expo](https://expo.dev)
- AI powered by [Deepgram](https://deepgram.com)
- Icons: Unicode emoji (universal support)

---

**Happy Journaling! 📖✨**
