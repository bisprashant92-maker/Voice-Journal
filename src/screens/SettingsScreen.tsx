import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  useColorScheme,
  Alert,
  Switch,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import * as FileSystem from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';
import { Colors, Spacing, Typography, BorderRadius, Shadows } from '../constants/theme';
import { useEntries } from '../store/useEntries';
import * as db from '../db';

export function SettingsScreen() {
  const navigation = useNavigation();
  // Use system color scheme
  // FIXED LIGHT THEME - Always use light theme
  const colorScheme = 'light';
  const colors = Colors[colorScheme];
  const { entries } = useEntries();
  
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [biometricLock, setBiometricLock] = useState(false);
  
  const handleSaveApiKey = () => {
    // In a real app, you'd save this to secure storage
    // For now, we'll just show a message
    Alert.alert('API Key', 'API keys should be stored in environment variables (.env file) for security. Set EXPO_PUBLIC_DEEPGRAM_KEY in your .env file.');
  };
  
  const handleExportData = async () => {
    try {
      const allEntries = await db.listEntries(1000);
      const exportData = {
        exportedAt: new Date().toISOString(),
        version: '1.0',
        entries: allEntries,
      };
      
      const json = JSON.stringify(exportData, null, 2);
      const fileName = `vibe-journal-export-${Date.now()}.json`;
      const documentDir = (FileSystem as any).documentDirectory;
      
      if (!documentDir) {
        throw new Error('Document directory not available');
      }
      
      const fileUri = documentDir + fileName;
      
      // Ensure the directory exists
      const dirInfo = await FileSystem.getInfoAsync(documentDir);
      if (!dirInfo.exists) {
        throw new Error('Document directory does not exist');
      }
      
      await FileSystem.writeAsStringAsync(fileUri, json);
      
      const canShare = await Sharing.isAvailableAsync();
      if (canShare) {
        await Sharing.shareAsync(fileUri);
      } else {
        Alert.alert('Success', `Data exported to ${fileUri}`);
      }
    } catch (error) {
      console.error('Failed to export data:', error);
      Alert.alert('Error', 'Failed to export data');
    }
  };
  
  const handleClearData = () => {
    Alert.alert(
      'Clear All Data',
      'This will permanently delete all your journal entries. This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete All',
          style: 'destructive', 
          onPress: async () => {
            try {
              // Delete all entries
              const allEntries = await db.listEntries(1000);
              for (const entry of allEntries) {
                await db.deleteEntry(entry.id);
              }
              Alert.alert('Success', 'All data has been cleared');
            } catch (error) {
              console.error('Failed to clear data:', error);
              Alert.alert('Error', 'Failed to clear data');
            }
          },
        },
      ]
    );
  };

    return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Header with Back Button */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Settings</Text>
        </View>
        <View style={{ width: 24 }} />
      </View>
      
      <ScrollView>
        <View style={styles.content}>
          <Text style={[styles.title, { color: colors.text }]}>Manage your preferences</Text>
        
        {/* Profile Card */}
        <TouchableOpacity style={[styles.profileCard, { backgroundColor: colors.surface }, Shadows.sm]}>
          <View style={[styles.avatar, { backgroundColor: colors.accent }]}>
            <Text style={styles.avatarText}>JD</Text>
          </View>
          <View style={styles.profileInfo}>
            <Text style={[styles.profileName, { color: colors.text }]}>Jane Doe</Text>
            <Text style={[styles.profileEmail, { color: colors.textSecondary }]}>jane.doe@example.com</Text>
          </View>
          <Text style={[styles.arrowText, { color: colors.textSecondary }]}>›</Text>
        </TouchableOpacity>
        
        {/* Preferences Section */}
        <Text style={[styles.sectionHeader, { color: colors.textSecondary }]}>PREFERENCES</Text>
        
        <View style={[styles.preferencesCard, { backgroundColor: colors.surface }, Shadows.sm]}>
          <TouchableOpacity style={styles.preferenceItem}>
            <Text style={styles.preferenceIcon}>🔔</Text>
            <View style={styles.preferenceInfo}>
              <Text style={[styles.preferenceTitle, { color: colors.text }]}>Notifications</Text>
              <Text style={[styles.preferenceDesc, { color: colors.textSecondary }]}>Daily reminders</Text>
            </View>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: colors.border, true: colors.accent }}
              thumbColor="#fff"
            />
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.preferenceItem}>
            <Text style={styles.preferenceIcon}>🌙</Text>
            <View style={styles.preferenceInfo}>
              <Text style={[styles.preferenceTitle, { color: colors.text }]}>Dark Mode</Text>
              <Text style={[styles.preferenceDesc, { color: colors.textSecondary }]}>Use dark theme</Text>
            </View>
            <Switch
              value={darkMode}
              onValueChange={setDarkMode}
              trackColor={{ false: colors.border, true: colors.accent }}
              thumbColor="#fff"
            />
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.preferenceItem}>
            <Text style={styles.preferenceIcon}>🔒</Text>
            <View style={styles.preferenceInfo}>
              <Text style={[styles.preferenceTitle, { color: colors.text }]}>Biometric Lock</Text>
              <Text style={[styles.preferenceDesc, { color: colors.textSecondary }]}>Use Face ID / Touch ID</Text>
            </View>
            <Switch
              value={biometricLock}
              onValueChange={setBiometricLock}
              trackColor={{ false: colors.border, true: colors.accent }}
              thumbColor="#fff"
            />
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.preferenceItem}>
            <Text style={styles.preferenceIcon}>🎨</Text>
            <View style={styles.preferenceInfo}>
              <Text style={[styles.preferenceTitle, { color: colors.text }]}>Theme</Text>
              <Text style={[styles.preferenceDesc, { color: colors.textSecondary }]}>Sunset Blush</Text>
            </View>
            <Text style={[styles.arrowText, { color: colors.textSecondary }]}>›</Text>
          </TouchableOpacity>
        </View>
        
        {/* Data & Privacy Section */}
        <Text style={[styles.sectionHeader, { color: colors.textSecondary }]}>DATA & PRIVACY</Text>
        
        <View style={[styles.privacyCard, { backgroundColor: colors.surface }, Shadows.sm]}>
          <TouchableOpacity style={styles.privacyItem} onPress={handleExportData}>
            <Text style={styles.preferenceIcon}>📥</Text>
            <View style={styles.preferenceInfo}>
              <Text style={[styles.preferenceTitle, { color: colors.text }]}>Export Data</Text>
              <Text style={[styles.preferenceDesc, { color: colors.textSecondary }]}>Download all entries</Text>
            </View>
            <Text style={[styles.arrowText, { color: colors.textSecondary }]}>›</Text>
          </TouchableOpacity>
        </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.md,
  },
  headerContent: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    ...Typography.h2,
    fontWeight: '700',
  },
  content: {
    padding: Spacing.lg,
    paddingBottom: Spacing.xxl,
  },
  title: {
    ...Typography.h4,
    marginBottom: Spacing.xs,
  },
  subtitle: {
    ...Typography.body,
    marginBottom: Spacing.lg,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: Spacing.md,
    borderRadius: BorderRadius.xl,
    marginBottom: Spacing.lg,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.md,
  },
  avatarText: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.light.primaryForeground,
  },
  profileInfo: {
    flex: 1,
  },
  profileName: {
    ...Typography.h4,
    marginBottom: Spacing.xs,
  },
  profileEmail: {
    ...Typography.bodySmall,
  },
  arrowText: {
    fontSize: 24,
    fontWeight: '300',
  },
  sectionHeader: {
    ...Typography.caption,
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    marginBottom: Spacing.sm,
    marginTop: Spacing.lg,
  },
  preferencesCard: {
    padding: Spacing.md,
    borderRadius: BorderRadius.xl,
    marginBottom: Spacing.md,
  },
  preferenceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
  },
  preferenceIcon: {
    fontSize: 24,
    marginRight: Spacing.md,
  },
  preferenceInfo: {
    flex: 1,
  },
  preferenceTitle: {
    ...Typography.body,
    fontWeight: '600',
    marginBottom: 2,
  },
  preferenceDesc: {
    ...Typography.caption,
  },
  privacyCard: {
    padding: Spacing.md,
    borderRadius: BorderRadius.xl,
  },
  privacyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
  },
});

