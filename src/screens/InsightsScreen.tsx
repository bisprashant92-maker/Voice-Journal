import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, useColorScheme } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useEntries } from '../store/useEntries';
import { MoodChip } from '../components/MoodChip';
import { TagChip } from '../components/TagChip';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../constants/theme';
import { Mood } from '../types';
import * as db from '../db';

export function InsightsScreen() {
  // Use system color scheme
  // FIXED LIGHT THEME - Always use light theme
  const colorScheme = 'light';
  const colors = Colors[colorScheme];
  const { entries } = useEntries();
  
  const [totalHours, setTotalHours] = useState(0);
  const [entryCount, setEntryCount] = useState(0);
  const [currentStreak, setCurrentStreak] = useState(0);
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
    loadInsights();
    calculateGrowthData();
  }, [entries]);
  
  const calculateGrowthData = () => {
    if (entries.length === 0) {
      setWeeklyData([]);
      return;
    }
    
    // Group entries by day for the last 7 days
    const now = Date.now();
    const dayInMs = 24 * 60 * 60 * 1000;
    const days: Array<{ period: string; count: number }> = [];
    
    for (let i = 6; i >= 0; i--) {
      const dayStart = now - (i + 1) * dayInMs;
      const dayEnd = now - i * dayInMs;
      
      const dayEntries = entries.filter(entry => 
        entry.createdAt >= dayStart && entry.createdAt < dayEnd
      );
      
      // Format day label (Mon, Tue, etc.)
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
      // Total hours
      const duration = await db.getTotalDuration();
      setTotalHours(Math.floor(duration / 60));
      
      // Entry count
      const count = await db.getEntriesCount();
      setEntryCount(count);
      
      // Calculate streaks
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
      setCurrentStreak(streak);
      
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
    } catch (error) {
      console.error('Failed to load insights:', error);
    }
  };
  
  const getMostFrequentMood = (): Mood | null => {
    const moods = Object.entries(moodFrequency)
      .filter(([, count]) => count > 0)
      .sort(([, a], [, b]) => b - a);
    
    return moods.length > 0 ? (moods[0][0] as Mood) : null;
  };
  
  const mostFrequentMood = getMostFrequentMood();
  
    return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        {/* Header */}
        <Text style={[styles.title, { color: colors.text }]}>Your Insights</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Track your journaling journey
        </Text>
        
        {/* Stats Grid - 2x2 */}
        <View style={styles.statsGrid}>
          <View style={[styles.statCard, { backgroundColor: colors.surface }, Shadows.sm]}>
            <View style={styles.statIconContainer}>
              <Ionicons name="flame" size={28} color={colors.accent} style={styles.statIcon} />
              <Ionicons name="trending-up" size={16} color={colors.accent} style={styles.statTrend} />
            </View>
            <Text style={[styles.statValue, { color: colors.text }]}>{currentStreak} {currentStreak === 1 ? 'day' : 'days'}</Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Current Streak</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: colors.surface }, Shadows.sm]}>
            <Ionicons name="star" size={28} color={colors.accent} style={styles.statIcon} />
            <Text style={[styles.statValue, { color: colors.text }]}>{longestStreak} {longestStreak === 1 ? 'day' : 'days'}</Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Longest Streak</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: colors.surface }, Shadows.sm]}>
            <Ionicons name="time-outline" size={28} color={colors.accent} style={styles.statIcon} />
            <Text style={[styles.statValue, { color: colors.text }]}>{avgDuration}m</Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Avg Duration</Text>
          </View>
          <View style={[styles.statCard, { backgroundColor: colors.surface }, Shadows.sm]}>
            <Ionicons name="stats-chart" size={28} color={colors.accent} style={styles.statIcon} />
            <Text style={[styles.statValue, { color: colors.text }]}>{totalHours}h</Text>
            <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Total Time</Text>
          </View>
        </View>
        
        {/* Weekly Activity */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Weekly Activity</Text>
          <View style={[styles.chartCard, { backgroundColor: colors.surface }, Shadows.sm]}>
            {/* Bar Chart */}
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
        
        {/* Mood Trends */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Mood Trends</Text>
          
          {mostFrequentMood ? (
            <>
              <View style={[styles.moodCard, { backgroundColor: colors.surface }, Shadows.sm]}>
                <Text style={[styles.moodLabel, { color: colors.textSecondary }]}>
                  Most Frequent Mood
                </Text>
                <View style={styles.moodContainer}>
                  <MoodChip mood={mostFrequentMood} colorScheme={colorScheme} />
                  <Text style={[styles.moodCount, { color: colors.text }]}>
                    {moodFrequency[mostFrequentMood]} entries
                  </Text>
                </View>
              </View>

              <View style={[styles.moodList, { backgroundColor: colors.surface }, Shadows.sm]}>
                <Text style={[styles.listTitle, { color: colors.text }]}>All Moods</Text>
                {(Object.entries(moodFrequency) as [Mood, number][])
                  .filter(([, count]) => count > 0)
                  .sort(([, a], [, b]) => b - a)
                  .map(([mood, count]) => (
                    <View key={mood} style={styles.moodRow}>
                      <MoodChip mood={mood} colorScheme={colorScheme} />
                      <View style={styles.moodBar}>
                        <View
                          style={[
                            styles.moodBarFill,
                            {
                              backgroundColor: colors.accent,
                              width: `${(count / entryCount) * 100}%`,
                            },
                          ]}
                        />
                      </View>
                      <Text style={[styles.moodBarCount, { color: colors.textSecondary }]}>
                        {count}
                      </Text>
                    </View>
                  ))}
              </View>
            </>
          ) : (
            <View style={[styles.emptyCard, { backgroundColor: colors.surface }, Shadows.sm]}>
              <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
                No mood data yet. Add moods to your entries to see trends.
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
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: Spacing.md,
    paddingBottom: Spacing.xxl,
  },
  title: {
    ...Typography.h2,
    marginBottom: Spacing.xs,
  },
  subtitle: {
    ...Typography.body,
    marginBottom: Spacing.lg,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
    marginBottom: Spacing.lg,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    padding: Spacing.lg,
    borderRadius: BorderRadius.xl,
    alignItems: 'center',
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
  chartSubtitle: {
    ...Typography.caption,
    textTransform: 'uppercase',
    fontWeight: '600',
    marginBottom: Spacing.md,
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
  barValue: {
    ...Typography.caption,
    fontSize: 11,
    fontWeight: '700',
    marginBottom: Spacing.xs,
  },
  barLabel: {
    ...Typography.caption,
    fontSize: 11,
    textAlign: 'center',
    marginTop: Spacing.xs,
  },
  chartSummary: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: Spacing.md,
    borderTopWidth: 1,
  },
  summaryItem: {
    alignItems: 'center',
  },
  summaryLabel: {
    ...Typography.caption,
    fontSize: 10,
    marginBottom: Spacing.xs,
  },
  summaryValue: {
    ...Typography.h4,
    fontWeight: '700',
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
  emptyCard: {
    padding: Spacing.lg,
    borderRadius: BorderRadius.lg,
    alignItems: 'center',
  },
  emptyText: {
    ...Typography.body,
    textAlign: 'center',
  },
});
