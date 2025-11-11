import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, useColorScheme, RefreshControl } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { useEntries } from '../store/useEntries';
import { EntryCard } from '../components/EntryCard';
import { SafeLinearGradient } from '../components/SafeLinearGradient';
import { PressableButton } from '../components/PressableButton';
import { Colors, Spacing, Typography, BorderRadius, Shadows, Gradients } from '../constants/theme';
import * as db from '../db';

const MOTIVATIONAL_QUOTES = [
  { text: 'You have power over your mind', subtitle: 'Marcus Aurelius', emoji: '🧠' },
  { text: 'The happiness of your life depends upon the quality of your thoughts', subtitle: 'Marcus Aurelius', emoji: '💭' },
  { text: 'Very little is needed to make a happy life', subtitle: 'Marcus Aurelius', emoji: '🌟' },
  { text: 'Success is nothing more than a few simple disciplines practiced every day', subtitle: 'Jim Rohn', emoji: '🎯' },
  { text: 'The best time to plant a tree was 20 years ago', subtitle: 'Chinese Proverb', emoji: '🌳' },
  { text: 'Be yourself; everyone else is already taken', subtitle: 'Oscar Wilde', emoji: '✨' },
  { text: 'What you get by achieving your goals is not as important', subtitle: 'Henry David Thoreau', emoji: '🏔️' },
  { text: 'The only way to do great work is to love what you do', subtitle: 'Steve Jobs', emoji: '❤️' },
];

type NavigationProp = NativeStackNavigationProp<any>;

export function HomeScreen() {
  const navigation = useNavigation<NavigationProp>();
  // FIXED LIGHT THEME - Always use light theme
  const colorScheme = 'light';
  const colors = Colors[colorScheme];
  const { entries, loadEntries, isLoading } = useEntries();
  const [streak, setStreak] = useState(0);
  const [totalMinutes, setTotalMinutes] = useState(0);
  const [currentQuote, setCurrentQuote] = useState(0);

  useEffect(() => {
    loadEntries();
    loadStats();
  }, []);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };
  
  const handleNextQuote = () => {
    setCurrentQuote((prev) => (prev + 1) % MOTIVATIONAL_QUOTES.length);
  };

  const loadStats = async () => {
    try {
      const duration = await db.getTotalDuration();
      setTotalMinutes(Math.floor(duration / 60));
      
      // Calculate streak (consecutive days with entries)
      const sortedEntries = [...entries].sort((a, b) => b.createdAt - a.createdAt);
      let currentStreak = 0;
      let lastDate: Date | null = null;
      
      for (const entry of sortedEntries) {
        const entryDate = new Date(entry.createdAt);
        entryDate.setHours(0, 0, 0, 0);
        
        if (!lastDate) {
          currentStreak = 1;
          lastDate = entryDate;
        } else {
          const daysDiff = Math.floor((lastDate.getTime() - entryDate.getTime()) / (1000 * 60 * 60 * 24));
          if (daysDiff === 1) {
            currentStreak++;
            lastDate = entryDate;
          } else if (daysDiff > 1) {
            break;
          }
        }
      }
      
      setStreak(currentStreak);
    } catch (error) {
      console.error('Failed to load stats:', error);
    }
  };
  
  const onRefresh = async () => {
    await loadEntries();
    await loadStats();
  };
  
  const quote = MOTIVATIONAL_QUOTES[currentQuote];
  const greeting = getGreeting();

  // Get recent entries (last 5)
  const recentEntries = entries.slice(0, 5);

  return (
    <ScrollView 
      style={[styles.container, { backgroundColor: colors.background }]}
      refreshControl={
        <RefreshControl
          refreshing={isLoading}
          onRefresh={onRefresh}
          tintColor={colors.primary}
        />
      }
    >
      {/* Header - Greeting */}
      <View style={styles.header}>
        <Text style={[styles.greeting, { color: colors.text }]}>
          {greeting}
        </Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          How are you feeling today?
        </Text>
      </View>
      
      {/* Quote Bar with Gradient */}
      <TouchableOpacity
        style={styles.quoteCard}
        onPress={handleNextQuote}
        activeOpacity={0.9}
      >
        <SafeLinearGradient
          colors={[...Gradients.quoteCard.colors]}
          start={Gradients.quoteCard.start}
          end={Gradients.quoteCard.end}
          style={styles.quoteGradient}
          fallbackColor={colors.accent}
        >
          <Text style={styles.quoteEmoji}>{quote.emoji}</Text>
          <Text style={styles.quoteText}>{quote.text}</Text>
          <Text style={styles.quoteAuthor}>{quote.subtitle}</Text>
          <View style={styles.quoteTapContainer}>
            <Text style={styles.quoteTap}>Tap for another</Text>
            <Text style={styles.quoteTapArrow}>↻</Text>
          </View>
        </SafeLinearGradient>
      </TouchableOpacity>
      
      {/* Start New Journal Entry Button */}
      <PressableButton 
        style={[styles.newEntryButton, Shadows.button]}
        onPress={() => navigation.navigate('Journal')}
      >
        {/* Base gradient layer */}
        <SafeLinearGradient
          colors={[...Gradients.button3D.colors]}
          start={Gradients.button3D.start}
          end={Gradients.button3D.end}
          locations={Gradients.button3D.locations}
          style={StyleSheet.absoluteFill}
          fallbackColor={colors.accent}
        />
        {/* Overlay gradient for 3D depth effect */}
        <SafeLinearGradient
          colors={[...Gradients.buttonOverlay.colors]}
          start={Gradients.buttonOverlay.start}
          end={Gradients.buttonOverlay.end}
          locations={Gradients.buttonOverlay.locations}
          style={StyleSheet.absoluteFill}
          fallbackColor="transparent"
        />
        {/* Content */}
        <View style={styles.newEntryGradient}>
          <Ionicons name="mic" size={20} color="#FFFFFF" style={styles.newEntryIcon} />
          <Text style={styles.newEntryText}>Start New Journal Entry</Text>
        </View>
      </PressableButton>
      
      {/* Overview Stats - 3 Cards */}
      <View style={styles.statsContainer}>
        <View style={[styles.statCard, { backgroundColor: colors.surface }, Shadows.sm]}>
          <Ionicons name="flame" size={28} color={colors.accentRose} style={styles.statIcon} />
          <Text style={[styles.statValue, { color: colors.text }]}>{streak}</Text>
          <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Day Streak</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: colors.surface }, Shadows.sm]}>
          <Ionicons name="document-text" size={28} color={colors.accentRose} style={styles.statIcon} />
          <Text style={[styles.statValue, { color: colors.text }]}>{entries.length}</Text>
          <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Total Entries</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: colors.surface }, Shadows.sm]}>
          <Ionicons name="time" size={28} color={colors.accentRose} style={styles.statIcon} />
          <Text style={[styles.statValue, { color: colors.text }]}>{totalMinutes}</Text>
          <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Hours Logged</Text>
        </View>
      </View>
      
      {/* Recent Entries Section */}
      <View style={styles.recentSection}>
        <View style={styles.recentHeader}>
          <Text style={[styles.recentTitle, { color: colors.text }]}>Recent Entries</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Entries')}>
            <Text style={[styles.viewAllText, { color: colors.accentRose }]}>View All</Text>
          </TouchableOpacity>
        </View>
        
        {recentEntries.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="mic-outline" size={64} color={colors.textSecondary} style={styles.emptyIcon} />
            <Text style={[styles.emptyTitle, { color: colors.text }]}>
              No entries yet
            </Text>
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
              Tap "Start New Journal Entry" above to begin
            </Text>
          </View>
        ) : (
          recentEntries.map((entry) => (
            <EntryCard
              key={entry.id}
              entry={entry}
              onPress={() => navigation.navigate('Entry', { entryId: entry.id })}
              colorScheme={colorScheme}
            />
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.md,
  },
  greeting: {
    ...Typography.h1,
    marginBottom: Spacing.xs,
    fontWeight: '700',
  },
  subtitle: {
    ...Typography.body,
  },
  quoteCard: {
    marginHorizontal: Spacing.md,
    marginBottom: Spacing.md,
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
  },
  quoteGradient: {
    padding: Spacing.lg,
    alignItems: 'flex-start',
  },
  quoteEmoji: {
    fontSize: 32,
    marginBottom: Spacing.md,
  },
  quoteText: {
    ...Typography.h4,
    color: '#FFFFFF',
    fontWeight: '600',
    marginBottom: Spacing.sm,
    lineHeight: 28,
  },
  quoteAuthor: {
    ...Typography.bodySmall,
    color: '#FFFFFF',
    marginBottom: Spacing.md,
  },
  quoteTapContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-end',
  },
  quoteTap: {
    ...Typography.bodySmall,
    color: '#FFFFFF',
    marginRight: Spacing.xs,
  },
  quoteTapArrow: {
    fontSize: 18,
    color: '#FFFFFF',
  },
  newEntryButton: {
    marginHorizontal: Spacing.md,
    marginBottom: Spacing.lg,
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
    position: 'relative',
  },
  newEntryGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: Spacing.md,
    position: 'relative',
    zIndex: 1,
  },
  newEntryIcon: {
    fontSize: 20,
    marginRight: Spacing.sm,
  },
  newEntryText: {
    ...Typography.button,
    color: '#FFFFFF',
    fontWeight: '700',
  },
  statsContainer: {
    flexDirection: 'row',
    gap: Spacing.sm,
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.lg,
  },
  statCard: {
    flex: 1,
    padding: Spacing.lg,
    borderRadius: BorderRadius.xl,
    alignItems: 'center',
  },
  statIcon: {
    marginBottom: Spacing.sm,
  },
  statValue: {
    ...Typography.h3,
    fontWeight: '700',
    marginBottom: Spacing.xs,
  },
  statLabel: {
    ...Typography.caption,
    fontSize: 12,
    textAlign: 'center',
  },
  recentSection: {
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.xxl,
  },
  recentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  recentTitle: {
    ...Typography.h4,
    fontWeight: '700',
  },
  viewAllText: {
    ...Typography.bodySmall,
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Spacing.xxl,
  },
  emptyIcon: {
    marginBottom: Spacing.md,
  },
  emptyTitle: {
    ...Typography.h4,
    marginBottom: Spacing.sm,
    textAlign: 'center',
  },
  emptyText: {
    ...Typography.bodySmall,
    textAlign: 'center',
  },
});
