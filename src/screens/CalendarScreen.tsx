import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  FlatList,
  TouchableOpacity,
  useColorScheme,
  TextInput,
  RefreshControl,
} from 'react-native';
import { Calendar } from 'react-native-calendars';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useEntries } from '../store/useEntries';
import { Entry, RootStackParamList } from '../types';
import { EntryCard } from '../components/EntryCard';
import { MoodChip } from '../components/MoodChip';
import { SafeLinearGradient } from '../components/SafeLinearGradient';
import { Colors, Spacing, Typography, BorderRadius, Shadows, Gradients } from '../constants/theme';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

type ViewMode = 'calendar' | 'list';

export function CalendarScreen() {
  // Use system color scheme
  // FIXED LIGHT THEME - Always use light theme
  const colorScheme = 'light';
  const colors = Colors[colorScheme];
  const navigation = useNavigation<NavigationProp>();
  const { entries, loadEntries, isLoading } = useEntries();
  
  const [viewMode, setViewMode] = useState<ViewMode>('calendar');
  const [searchQuery, setSearchQuery] = useState('');
  const [selected, setSelected] = useState(getTodayString());
  const [selectedEntries, setSelectedEntries] = useState<Entry[]>([]);
  
  useEffect(() => {
    loadEntries();
  }, []);
  
  // Format date as YYYY-MM-DD for calendar
  function getTodayString() {
    const today = new Date();
    return today.toISOString().split('T')[0];
  }
  
  // Get marked dates object for calendar
  function getMarkedDates() {
    const marked: any = {};
    
    // Mark dates that have entries
    entries.forEach((entry) => {
      const date = new Date(entry.createdAt).toISOString().split('T')[0];
      if (!marked[date]) {
        marked[date] = {
          marked: true,
          dotColor: colors.accentPurple,
        };
      }
    });
    
    // Highlight selected date with gradient-like color (using pink-300 which is start of gradient)
    if (selected) {
      marked[selected] = {
        ...marked[selected],
        selected: true,
        selectedColor: colors.calendarActiveStart, // Pink-300 to match gradient
        selectedTextColor: '#FFFFFF',
      };
    }
    
    return marked;
  }
  
  // Get entries for selected date
  function getEntriesForDate(dateString: string) {
    const selectedDate = new Date(dateString);
    const startOfDay = new Date(selectedDate.setHours(0, 0, 0, 0)).getTime();
    const endOfDay = new Date(selectedDate.setHours(23, 59, 59, 999)).getTime();
    
    return entries.filter(
      (entry) => entry.createdAt >= startOfDay && entry.createdAt <= endOfDay
    );
  }
  
  // Update selected entries when date changes
  useEffect(() => {
    if (selected) {
      const dayEntries = getEntriesForDate(selected);
      setSelectedEntries(dayEntries);
    }
  }, [selected, entries]);
  
  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };
  
  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString([], {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
  };
  
  const selectedDateDisplay = new Date(selected).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  
  // Filter entries based on search query (for list view)
  const filteredEntries = entries.filter((entry) => {
    if (!searchQuery.trim()) return true;
    const query = searchQuery.toLowerCase();
    return (
      entry.title.toLowerCase().includes(query) ||
      entry.transcript.toLowerCase().includes(query) ||
      entry.tags.some((tag) => tag.toLowerCase().includes(query)) ||
      entry.mood?.toLowerCase().includes(query)
    );
  });
  
  const onRefresh = async () => {
    await loadEntries();
  };
  
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header with View Toggle */}
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Your Entries</Text>
        <View style={[styles.toggleContainer, { backgroundColor: colors.surface }, Shadows.sm]}>
          <TouchableOpacity
            style={styles.toggleButton}
            onPress={() => setViewMode('calendar')}
            activeOpacity={0.8}
          >
            {viewMode === 'calendar' ? (
              <SafeLinearGradient
                colors={Gradients.calendarActive.colors}
                start={Gradients.calendarActive.start}
                end={Gradients.calendarActive.end}
                style={styles.toggleGradient}
                fallbackColor={colors.accent}
              >
                <Text style={[styles.toggleText, { color: '#FFFFFF' }]}>
                  📅 Calendar
                </Text>
              </SafeLinearGradient>
            ) : (
              <Text style={[styles.toggleText, { color: colors.textSecondary }]}>
                📅 Calendar
              </Text>
            )}
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.toggleButton}
            onPress={() => setViewMode('list')}
            activeOpacity={0.8}
          >
            {viewMode === 'list' ? (
              <SafeLinearGradient
                colors={Gradients.calendarActive.colors}
                start={Gradients.calendarActive.start}
                end={Gradients.calendarActive.end}
                style={styles.toggleGradient}
                fallbackColor={colors.accent}
              >
                <Text style={[styles.toggleText, { color: '#FFFFFF' }]}>
                  📋 List
                </Text>
              </SafeLinearGradient>
            ) : (
              <Text style={[styles.toggleText, { color: colors.textSecondary }]}>
                📋 List
              </Text>
            )}
          </TouchableOpacity>
        </View>
      </View>
      
      {/* Search Bar */}
      <View style={[styles.searchContainer, { backgroundColor: colors.surface }, Shadows.sm]}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={[styles.searchInput, { color: colors.text }]}
          placeholder="Search entries, tags, moods..."
          placeholderTextColor={colors.textSecondary}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Text style={styles.clearIcon}>✕</Text>
          </TouchableOpacity>
        )}
      </View>
      
      {viewMode === 'calendar' ? (
        /* Calendar View */
        <ScrollView>
          <View style={[styles.calendarCard, { backgroundColor: colors.surface }, Shadows.md]}>
            <Calendar
              current={selected}
          onDayPress={(day) => setSelected(day.dateString)}
          markedDates={getMarkedDates()}
          theme={{
            backgroundColor: colors.surface,
            calendarBackground: colors.surface,
            textSectionTitleColor: colors.textSecondary,
            selectedDayBackgroundColor: colors.calendarActiveStart,
            selectedDayTextColor: '#FFFFFF',
            todayTextColor: colors.primary,
            dayTextColor: colors.text,
            textDisabledColor: colors.border,
            dotColor: colors.primary,
            selectedDotColor: '#FFFFFF',
            arrowColor: colors.primary,
            monthTextColor: colors.text,
            textDayFontFamily: 'System',
            textMonthFontFamily: 'System',
            textDayHeaderFontFamily: 'System',
            textDayFontSize: 16,
            textMonthFontSize: 18,
            textDayHeaderFontSize: 14,
          }}
        />
      </View>
      
      {/* Selected Date Header */}
      <View style={styles.dateHeader}>
        <Text style={[styles.dateTitle, { color: colors.text }]}>
          {selectedDateDisplay}
        </Text>
        <Text style={[styles.entryCount, { color: colors.textSecondary }]}>
          {selectedEntries.length} {selectedEntries.length === 1 ? 'entry' : 'entries'}
        </Text>
      </View>
      
      {/* Entries List */}
      <ScrollView style={styles.entriesList} contentContainerStyle={styles.entriesContent}>
        {selectedEntries.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
              ☁️ No entries for this day
            </Text>
            <Text style={[styles.emptySubtext, { color: colors.textSecondary }]}>
              Tap the + button to create one
            </Text>
          </View>
        ) : (
          selectedEntries.map((entry) => (
            <TouchableOpacity
              key={entry.id}
              style={[styles.entryCard, { backgroundColor: colors.surface }, Shadows.sm]}
              onPress={() => navigation.navigate('Entry', { entryId: entry.id })}
            >
              {/* Time */}
              <Text style={[styles.entryTime, { color: colors.textSecondary }]}>
                {formatTime(entry.createdAt)}
              </Text>
              
              {/* Title */}
              <Text style={[styles.entryTitle, { color: colors.text }]} numberOfLines={1}>
                {entry.title}
              </Text>
              
              {/* Duration & Mood */}
              <View style={styles.entryMeta}>
                <Text style={[styles.entryDuration, { color: colors.textSecondary }]}>
                  🎙️ {formatDuration(entry.duration)}
                </Text>
                {entry.mood && (
                  <MoodChip mood={entry.mood} colorScheme={colorScheme} />
                )}
              </View>
              
              {/* AI Summary Preview */}
              {entry.ai.summary && (
                <Text
                  style={[styles.entrySummary, { color: colors.textSecondary }]}
                  numberOfLines={2}
                >
                  {entry.ai.summary}
                </Text>
              )}
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
        </ScrollView>
      ) : (
        /* List View */
        <FlatList
          data={filteredEntries}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <EntryCard
              entry={item}
              onPress={() => navigation.navigate('Entry', { entryId: item.id })}
              colorScheme={colorScheme}
            />
          )}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={[styles.emptyTextLarge, { color: colors.text }]}>
                🎙️ No entries yet
              </Text>
              <Text style={[styles.emptySubtext, { color: colors.textSecondary }]}>
                Tap the Journal tab to create your first entry
              </Text>
            </View>
          }
          refreshControl={
            <RefreshControl
              refreshing={isLoading}
              onRefresh={onRefresh}
              tintColor={colors.primary}
            />
          }
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  title: {
    ...Typography.h2,
  },
  toggleContainer: {
    flexDirection: 'row',
    borderRadius: BorderRadius.full,
    padding: 4,
  },
  toggleButton: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
  },
  toggleText: {
    ...Typography.bodySmall,
    fontWeight: '600',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: Spacing.md,
    marginBottom: Spacing.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
  },
  searchIcon: {
    fontSize: 18,
    marginRight: Spacing.sm,
  },
  searchInput: {
    flex: 1,
    ...Typography.body,
    paddingVertical: Spacing.xs,
  },
  clearIcon: {
    fontSize: 20,
    color: '#999',
    paddingHorizontal: Spacing.sm,
  },
  listContent: {
    paddingHorizontal: Spacing.md,
    paddingBottom: 100,
  },
  emptyTextLarge: {
    ...Typography.h3,
    textAlign: 'center',
    marginBottom: Spacing.sm,
  },
  calendarCard: {
    margin: Spacing.md,
    borderRadius: BorderRadius.lg,
    padding: Spacing.sm,
  },
  dateHeader: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  dateTitle: {
    ...Typography.h3,
    marginBottom: Spacing.xs,
  },
  entryCount: {
    ...Typography.caption,
  },
  entriesList: {
    flex: 1,
  },
  entriesContent: {
    padding: Spacing.md,
    paddingTop: Spacing.sm,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.xxl,
  },
  emptyText: {
    ...Typography.h4,
    marginBottom: Spacing.sm,
  },
  emptySubtext: {
    ...Typography.bodySmall,
  },
  entryCard: {
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.md,
  },
  entryTime: {
    ...Typography.caption,
    marginBottom: Spacing.xs,
  },
  entryTitle: {
    ...Typography.h4,
    marginBottom: Spacing.sm,
  },
  entryMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  entryDuration: {
    ...Typography.bodySmall,
  },
  entrySummary: {
    ...Typography.bodySmall,
    fontStyle: 'italic',
  },
});

