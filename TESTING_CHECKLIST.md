# 🧪 Testing Checklist

## Pre-Launch Tests

### ✅ Installation & Setup
- [ ] `npm install` completes without errors
- [ ] Create `.env` file with `EXPO_PUBLIC_GEMINI_KEY`
- [ ] `npm start` launches successfully
- [ ] App opens on iOS/Android/Web

### ✅ Database Initialization
- [ ] App initializes without crashes
- [ ] No SQLite errors in console
- [ ] Database creates entries table
- [ ] Indexes are created

### ✅ Navigation
- [ ] Bottom tabs are visible
- [ ] Can navigate between: Home, Search, Insights, Settings
- [ ] Tab icons display correctly (emoji)
- [ ] Active tab is highlighted

## Core Features

### 🎙️ Audio Recording
- [ ] Tap FAB button opens Recording screen
- [ ] Recording screen shows "Ready to Record"
- [ ] Tap mic starts recording
- [ ] Duration timer counts up
- [ ] Waveform shows animation during recording
- [ ] Pause/resume works
- [ ] Cancel returns to home
- [ ] Stop saves recording and navigates to Entry screen

### 📝 Entry Management
- [ ] New entry appears in Home screen list
- [ ] Entry shows title, date, duration
- [ ] Tap entry opens Entry screen
- [ ] Audio player shows
- [ ] Tap play/pause controls audio
- [ ] Progress bar updates during playback
- [ ] Can edit transcript
- [ ] Save transcript updates entry

### 🤖 AI Insights
- [ ] "Generate" button is visible
- [ ] Without API key: shows mock data
- [ ] With API key: calls Gemini API
- [ ] Shows summary text
- [ ] Shows topics as chips
- [ ] Shows sentiment
- [ ] Insights persist after refresh

### 📊 Insights & Analytics
- [ ] Insights tab shows stats cards
- [ ] Total entries count is accurate
- [ ] Weekly count calculates correctly
- [ ] Total time sums all durations
- [ ] Mood trends appear if moods exist
- [ ] Top topics appear if insights generated
- [ ] Empty states show when no data

### 🔍 Search & Filter
- [ ] Search bar accepts text input
- [ ] Search returns matching entries
- [ ] Clear button (✕) appears when searching
- [ ] Mood filters toggle on/off
- [ ] Filtering by mood works
- [ ] Empty state shows "No results"
- [ ] Can navigate to entry from search results

### ⚙️ Settings
- [ ] API key input field visible
- [ ] Export data creates JSON file
- [ ] Export shows share dialog
- [ ] Clear all data shows confirmation
- [ ] Clear all data deletes entries
- [ ] Statistics display correctly

## Data Persistence

### 💾 Local Storage
- [ ] Close app completely
- [ ] Reopen app
- [ ] All entries still exist
- [ ] Audio files still playable
- [ ] Transcripts preserved
- [ ] AI insights preserved

### 📤 Export/Import
- [ ] Export creates valid JSON
- [ ] JSON includes all entry data
- [ ] JSON includes audio URIs
- [ ] File can be shared

## UI/UX Polish

### 🎨 Theme & Styling
- [ ] Cozy Cabin colors applied
- [ ] Light mode looks good
- [ ] Dark mode looks good (system setting)
- [ ] Consistent spacing and borders
- [ ] Shadows appear on cards
- [ ] Smooth transitions between screens

### 📱 Responsiveness
- [ ] Works on different screen sizes
- [ ] ScrollViews scroll smoothly
- [ ] FlatLists render efficiently
- [ ] No UI clipping or overflow
- [ ] Buttons have proper touch targets

### ♿ Accessibility
- [ ] Text is readable (contrast)
- [ ] Touch targets are 44x44+
- [ ] Emojis display consistently

## Error Handling

### 🚨 Edge Cases
- [ ] Recording with no microphone permission → shows alert
- [ ] Generate insights with no transcript → shows alert
- [ ] Generate insights with no API key → uses mock data
- [ ] Play audio with missing file → shows error
- [ ] Search with empty database → shows empty state
- [ ] Very long transcript → TextInput handles it
- [ ] Very long duration → formats correctly

## Performance

### ⚡ Speed & Efficiency
- [ ] App launches in < 3 seconds
- [ ] List scrolling is smooth (60fps)
- [ ] Audio recording has no lag
- [ ] No memory leaks after 10 entries
- [ ] Database queries are fast (< 100ms)

## Bonus Features to Test

### 🔥 Streaks
- [ ] Journal on consecutive days
- [ ] Streak badge appears on Home
- [ ] Streak count is accurate

### 📈 Mood Charts
- [ ] Create entries with different moods
- [ ] Mood frequency chart updates
- [ ] Most frequent mood highlights

### 🏷️ Tags & Topics
- [ ] AI-generated topics appear as chips
- [ ] Topics show in Insights → Top Topics
- [ ] Topic counts are accurate

## Known Issues to Document

- [ ] ⚠️ No on-device transcription (react-native-voice unavailable)
- [ ] ⚠️ Cloud transcription not implemented (future feature)
- [ ] ⚠️ Charts are text-based (visual charts v2)

## Performance Benchmarks

Record these values:

- **App Launch Time**: ___ seconds
- **Database Init**: ___ ms
- **Record 30s Audio**: ___ MB file size
- **100 Entries Load**: ___ ms
- **Search 100 Entries**: ___ ms
- **AI Insight Generation**: ___ seconds

## Sign-Off Checklist

Before considering complete:

- [ ] All TODOs in code resolved or documented
- [ ] No console errors or warnings
- [ ] No linter errors
- [ ] README.md is complete
- [ ] QUICKSTART.md is accurate
- [ ] BUILD_SUMMARY.md reflects current state
- [ ] All dependencies in package.json
- [ ] TypeScript compiles without errors

## Test Scenarios

### Scenario 1: First-Time User
1. Install app
2. Open app → sees empty state
3. Tap FAB → records first entry
4. Views entry → sees player
5. Explores Insights → sees empty state
6. Sets up API key in Settings

### Scenario 2: Daily User
1. Open app → sees existing entries
2. Records new entry quickly
3. Edits transcript
4. Generates insights
5. Checks weekly streak
6. Searches old entries

### Scenario 3: Power User
1. Records 20+ entries
2. Generates insights on all
3. Explores mood trends
4. Filters by mood
5. Exports all data
6. Verifies data export

---

## Test Results Summary

**Date Tested**: ___________  
**Tester**: ___________  
**Platform**: iOS / Android / Web  
**Pass Rate**: ___ / ___ tests passed

**Overall Status**: ⬜ Pass | ⬜ Pass with Issues | ⬜ Fail

**Notes**:

