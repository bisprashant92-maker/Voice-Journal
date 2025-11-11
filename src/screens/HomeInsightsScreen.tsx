import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, RefreshControl } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { useEntries } from '../store/useEntries';
import { EntryCard } from '../components/EntryCard';
import { MoodChip, moodColors, moodEmojis } from '../components/MoodChip';
import { TagChip } from '../components/TagChip';
import { SafeLinearGradient } from '../components/SafeLinearGradient';
import { PressableButton } from '../components/PressableButton';
import { DonutChart } from '../components/DonutChart';
import { Colors, Spacing, Typography, BorderRadius, Shadows, Gradients } from '../constants/theme';
import { Mood } from '../types';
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

export function HomeInsightsScreen() {
  const navigation = useNavigation<NavigationProp>();
  const colorScheme = 'light';
  const colors = Colors[colorScheme];
  const { entries, loadEntries, isLoading } = useEntries();
  const [streak, setStreak] = useState(0);
  const [totalMinutes, setTotalMinutes] = useState(0);
  const [currentQuote, setCurrentQuote] = useState(0);
  
  // Insights state
  const [totalHours, setTotalHours] = useState(0);
  const [entryCount, setEntryCount] = useState(0);
  const [currentStreakInsights, setCurrentStreakInsights] = useState(0);
  const [longestStreak, setLongestStreak] = useState(0);
  const [avgDuration, setAvgDuration] = useState(0);
  const [moodFrequency, setMoodFrequency] = useState<Record<Mood, number>>({
    happy: 0,
    sad: 0,
    anxious: 0,
    calm: 0,
    excited: 0,
    angry: 0,
    neutral: 0,
  });
  const [topTopics, setTopTopics] = useState<Array<{ topic: string; count: number }>>([]);
  const [weeklyData, setWeeklyData] = useState<Array<{ period: string; count: number }>>([]);

  useEffect(() => {
    loadEntries();
    loadStats();
    loadInsights();
  }, [entries]);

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

  const calculateGrowthData = () => {
    if (entries.length === 0) {
      setWeeklyData([]);
      return;
    }
    
    const now = Date.now();
    const dayInMs = 24 * 60 * 60 * 1000;
    const days: Array<{ period: string; count: number }> = [];
    
    for (let i = 6; i >= 0; i--) {
      const dayStart = now - (i + 1) * dayInMs;
      const dayEnd = now - i * dayInMs;
      
      const dayEntries = entries.filter(entry => 
        entry.createdAt >= dayStart && entry.createdAt < dayEnd
      );
      
      const dayDate = new Date(dayStart);
      const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      const dayLabel = dayNames[dayDate.getDay()];
      
      days.push({
        period: dayLabel,
        count: dayEntries.length,
      });
    }
    
    setWeeklyData(days);
  };

  const loadInsights = async () => {
    try {
      const duration = await db.getTotalDuration();
      setTotalHours(Math.floor(duration / 60));
      
      const count = await db.getEntriesCount();
      setEntryCount(count);
      
      const sortedEntries = [...entries].sort((a, b) => b.createdAt - a.createdAt);
      
      // Current streak
      let streak = 0;
      let lastDate: Date | null = null;
      for (const entry of sortedEntries) {
        const entryDate = new Date(entry.createdAt);
        entryDate.setHours(0, 0, 0, 0);
        
        if (!lastDate) {
          streak = 1;
          lastDate = entryDate;
        } else {
          const daysDiff = Math.floor((lastDate.getTime() - entryDate.getTime()) / (1000 * 60 * 60 * 24));
          if (daysDiff === 1) {
            streak++;
            lastDate = entryDate;
          } else if (daysDiff > 1) {
            break;
          }
        }
      }
      setCurrentStreakInsights(streak);
      
      // Longest streak
      let maxStreak = 0;
      let currentMaxStreak = 1;
      let lastMaxDate: Date | null = null;
      
      for (let i = 0; i < sortedEntries.length; i++) {
        const entryDate = new Date(sortedEntries[i].createdAt);
        entryDate.setHours(0, 0, 0, 0);
        
        if (!lastMaxDate) {
          lastMaxDate = entryDate;
        } else {
          const daysDiff = Math.floor((lastMaxDate.getTime() - entryDate.getTime()) / (1000 * 60 * 60 * 24));
          if (daysDiff === 1) {
            currentMaxStreak++;
            lastMaxDate = entryDate;
          } else {
            maxStreak = Math.max(maxStreak, currentMaxStreak);
            currentMaxStreak = 1;
            lastMaxDate = entryDate;
          }
        }
      }
      setLongestStreak(Math.max(maxStreak, currentMaxStreak));
      
      // Average duration
      if (entries.length > 0) {
        const totalDuration = entries.reduce((sum, entry) => sum + entry.duration, 0);
        setAvgDuration(Math.round(totalDuration / entries.length / 60));
      }
      
      // Mood frequency
      const moodCounts: Record<string, number> = {};
      entries.forEach((entry) => {
        if (entry.mood) {
          moodCounts[entry.mood] = (moodCounts[entry.mood] || 0) + 1;
        }
      });
      setMoodFrequency(moodCounts as Record<Mood, number>);
      
      // Topic frequency
      const topicCounts: Record<string, number> = {};
      entries.forEach((entry) => {
        if (entry.ai.topics) {
          entry.ai.topics.forEach((topic) => {
            topicCounts[topic] = (topicCounts[topic] || 0) + 1;
          });
        }
      });
      
      const sortedTopics = Object.entries(topicCounts)
        .sort(([, a], [, b]) => b - a)
        .slice(0, 10)
        .map(([topic, count]) => ({ topic, count }));
      
      setTopTopics(sortedTopics);
      calculateGrowthData();
    } catch (error) {
      console.error('Failed to load insights:', error);
    }
  };
  
  const onRefresh = async () => {
    await loadEntries();
    await loadStats();
    await loadInsights();
  };
  
  const quote = MOTIVATIONAL_QUOTES[currentQuote];
  const greeting = getGreeting();
  const recentEntries = entries.slice(0, 5);

  const getMostFrequentMood = (): Mood | null => {
    const moods = Object.entries(moodFrequency)
      .filter(([, count]) => count > 0)
      .sort(([, a], [, b]) => b - a);
    
    return moods.length > 0 ? (moods[0][0] as Mood) : null;
  };
  
  const mostFrequentMood = getMostFrequentMood();

  const renderHome = () => (
    <View style={styles.tabContent}>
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
          <Ionicons name="mic" size={20} color={colors.primaryForeground} style={styles.newEntryIcon} />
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
    </View>
  );

  const renderInsights = () => (
    <View style={styles.content}>
        {/* Weekly Activity */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Weekly Activity</Text>
          <View style={[styles.chartCard, { backgroundColor: colors.surface }, Shadows.sm]}>
            <View style={styles.chartContainer}>
              <View style={styles.yAxisLabels}>
                {[8, 6, 4, 2, 0].map((val) => (
                  <Text key={val} style={[styles.yAxisLabel, { color: colors.textSecondary }]}>
                    {val}
                  </Text>
                ))}
              </View>
              <View style={styles.chart}>
                {weeklyData.map((day, index) => {
                  const maxCount = 8;
                  const barHeight = (day.count / maxCount) * 120;
                  
                  return (
                    <View key={index} style={styles.barContainer}>
                      <View style={styles.barColumn}>
                        <View 
                          style={[
                            styles.bar, 
                            { 
                              height: barHeight || 4,
                              backgroundColor: day.count > 0 ? colors.accent : colors.border,
                            }
                          ]} 
                        />
                      </View>
                      <Text style={[styles.barLabel, { color: colors.textSecondary }]}>
                        {day.period}
                      </Text>
                    </View>
                  );
                })}
              </View>
            </View>
          </View>
        </View>
        
        {/* Weekly Summary */}
        {weeklyData.length > 0 && (
          <View style={styles.section}>
            <View style={[styles.activityCard, { backgroundColor: colors.surface }, Shadows.sm]}>
              <Text style={[styles.activityText, { color: colors.text }]}>
                You've journaled <Text style={{ color: colors.accent, fontWeight: '700' }}>{weeklyData.reduce((sum, day) => sum + day.count, 0)}</Text> times
                this week
              </Text>
              {weeklyData.reduce((sum, day) => sum + day.count, 0) < 7 && (
                <Text style={[styles.activityHint, { color: colors.textSecondary }]}>
                  Try to journal daily for the best insights!
                </Text>
              )}
            </View>
          </View>
        )}
        
        {/* Mood Distribution */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Mood Distribution</Text>
          
          {entryCount > 0 ? (
            <View style={[styles.moodDistributionCard, { backgroundColor: colors.surface }, Shadows.sm]}>
              {/* Donut Chart - Disabled until new dev client with SVG is installed */}
              {/* <View style={styles.donutContainer}>
                <DonutChart data={moodFrequency} size={200} strokeWidth={20} />
              </View> */}
              
              {/* Legend */}
              <View style={styles.moodLegend}>
                {Object.entries(moodFrequency)
                  .filter(([, count]) => count > 0)
                  .map(([mood, count], index, array) => {
                    const total = array.reduce((sum, [, c]) => sum + c, 0);
                    const percentage = Math.round((count / total) * 100);
                    
                    return (
                      <View key={mood} style={styles.moodLegendItem}>
                        <View style={[styles.moodDot, { backgroundColor: moodColors[mood] }]} />
                        <Text style={styles.moodEmoji}>{moodEmojis[mood]}</Text>
                        <Text style={[styles.moodLegendText, { color: colors.text }]}>
                          {mood.charAt(0).toUpperCase() + mood.slice(1)}
                        </Text>
                        <Text style={[styles.moodPercentage, { color: colors.textSecondary }]}>
                          {count} ({percentage}%)
                        </Text>
                      </View>
                    );
                  })}
              </View>
            </View>
          ) : (
            <View style={[styles.emptyCard, { backgroundColor: colors.surface }, Shadows.sm]}>
              <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
                No mood data yet. Add moods to your entries to see distribution.
              </Text>
            </View>
          )}
        </View>

        {/* Top Topics */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Top Topics</Text>
          
          {topTopics.length > 0 ? (
            <View style={[styles.topicsCard, { backgroundColor: colors.surface }, Shadows.sm]}>
              <View style={styles.topicsContainer}>
                {topTopics.map(({ topic, count }) => (
                  <View key={topic} style={styles.topicItem}>
                    <TagChip tag={topic} colorScheme={colorScheme} />
                    <Text style={[styles.topicCount, { color: colors.textSecondary }]}>
                      {count}×
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          ) : (
            <View style={[styles.emptyCard, { backgroundColor: colors.surface }, Shadows.sm]}>
              <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
                No topics yet. Generate AI insights on your entries to see topic trends.
              </Text>
            </View>
          )}
        </View>
    </View>
  );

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
      {/* Header with Greeting and Settings Icon */}
      <View style={styles.header}>
        <View style={styles.greetingContainer}>
          <Text style={[styles.greeting, { color: colors.text }]}>{greeting}</Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            How are you feeling today?
          </Text>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('Settings')}>
          <Ionicons name="settings-outline" size={24} color={colors.text} />
        </TouchableOpacity>
      </View>
      
      {/* Home Content */}
      {renderHome()}
      
      {/* Insights Section */}
      {renderInsights()}
    </ScrollView>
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
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.md,
  },
  greetingContainer: {
    flex: 1,
  },
  greeting: {
    ...Typography.h1,
    marginBottom: Spacing.xs,
    fontWeight: '700',
  },
  subtitle: {
    ...Typography.body,
  },
  title: {
    ...Typography.h2,
  },
  toggleContainer: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.md,
    gap: Spacing.sm,
  },
  toggleButton: {
    flex: 1,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    alignItems: 'center',
    backgroundColor: Colors.light.surface,
  },
  activeToggle: {
    backgroundColor: Colors.light.accent,
  },
  toggleText: {
    ...Typography.button,
    fontWeight: '600',
    color: Colors.light.textSecondary,
  },
  activeToggleText: {
    color: Colors.light.primaryForeground,
  },
  tabContent: {
    flex: 1,
  },
  content: {
    padding: Spacing.md,
    paddingBottom: Spacing.xxl,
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
    fontWeight: '600',
    marginBottom: Spacing.sm,
    lineHeight: 28,
  },
  quoteAuthor: {
    ...Typography.bodySmall,
    marginBottom: Spacing.md,
  },
  quoteTapContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-end',
  },
  quoteTap: {
    ...Typography.bodySmall,
    marginRight: Spacing.xs,
  },
  quoteTapArrow: {
    fontSize: 18,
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
  statEmoji: {
    fontSize: 28,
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
  statIcon: {
    marginBottom: Spacing.sm,
  },
  statIconContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.sm,
  },
  statTrend: {
    marginLeft: -8,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
    marginBottom: Spacing.lg,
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
  emptyCard: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
  },
  section: {
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    ...Typography.h3,
    marginBottom: Spacing.md,
  },
  chartCard: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
  },
  chartContainer: {
    flexDirection: 'row',
    marginBottom: Spacing.md,
  },
  yAxisLabels: {
    justifyContent: 'space-between',
    paddingRight: Spacing.sm,
    height: 160,
  },
  yAxisLabel: {
    ...Typography.caption,
    fontSize: 10,
  },
  chart: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-around',
    height: 160,
    paddingBottom: Spacing.md,
    flex: 1,
  },
  barContainer: {
    alignItems: 'center',
    flex: 1,
  },
  barColumn: {
    alignItems: 'center',
    justifyContent: 'flex-end',
    height: 140,
    marginBottom: Spacing.xs,
  },
  bar: {
    width: 24,
    borderRadius: BorderRadius.sm,
    minHeight: 4,
  },
  barLabel: {
    ...Typography.caption,
    fontSize: 11,
    textAlign: 'center',
    marginTop: Spacing.xs,
  },
  activityCard: {
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
  },
  activityText: {
    ...Typography.body,
    marginBottom: Spacing.sm,
  },
  activityHint: {
    ...Typography.bodySmall,
    fontStyle: 'italic',
  },
  moodCard: {
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    marginBottom: Spacing.md,
  },
  moodLabel: {
    ...Typography.caption,
    fontWeight: '600',
    textTransform: 'uppercase',
    marginBottom: Spacing.sm,
  },
  moodContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  moodCount: {
    ...Typography.body,
  },
  moodList: {
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
  },
  listTitle: {
    ...Typography.h4,
    marginBottom: Spacing.md,
  },
  moodRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  moodBar: {
    flex: 1,
    height: 8,
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
    marginLeft: Spacing.md,
    marginRight: Spacing.sm,
    overflow: 'hidden',
  },
  moodBarFill: {
    height: '100%',
  },
  moodBarCount: {
    ...Typography.bodySmall,
    minWidth: 30,
    textAlign: 'right',
  },
  topicsCard: {
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
  },
  topicsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  topicItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  topicCount: {
    ...Typography.caption,
  },
  moodDistributionCard: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
  },
  donutContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: Spacing.lg,
  },
  moodLegend: {
    marginTop: Spacing.md,
  },
  moodLegendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  moodDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: Spacing.xs,
  },
  moodEmoji: {
    fontSize: 16,
    marginRight: Spacing.xs,
  },
  moodLegendText: {
    ...Typography.body,
    flex: 1,
  },
  moodPercentage: {
    ...Typography.caption,
  },
  keepGoingCard: {
    marginHorizontal: Spacing.md,
    borderRadius: BorderRadius.lg,
    overflow: 'hidden',
  },
  keepGoingGradient: {
    padding: Spacing.lg,
  },
  keepGoingTitle: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: Spacing.sm,
  },
  keepGoingText: {
    fontSize: 15,
    marginBottom: Spacing.md,
    lineHeight: 22,
  },
  keepGoingTip: {
    fontSize: 13,
    fontStyle: 'italic',
    opacity: 0.9,
  },
});
