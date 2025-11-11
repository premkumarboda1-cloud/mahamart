import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch, Pressable, Alert, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, radii } from '../../../src/theme';

type Preference = {
  id: string;
  label: string;
  value: boolean;
};

const initialPreferences: Preference[] = [
  { id: 'notifications', label: 'Push notifications', value: true },
  { id: 'email', label: 'Email offers', value: false },
  { id: 'sms', label: 'SMS alerts', value: false }
];

export default function SettingsScreen() {
  const [preferences, setPreferences] = useState(initialPreferences);

  const togglePreference = (id: string) => {
    setPreferences((prev) => prev.map((pref) => (pref.id === id ? { ...pref, value: !pref.value } : pref)));
  };

  const clearCache = () => {
    Alert.alert('Cache cleared', 'We removed cached data for a clean start.');
  };

  const contactSupport = () => {
    Alert.alert('Contact support', 'Email us at support@mahamart.app');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Settings</Text>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preferences</Text>
          {preferences.map((pref) => (
            <View key={pref.id} style={styles.preferenceRow}>
              <Text style={styles.preferenceLabel}>{pref.label}</Text>
              <Switch
                value={pref.value}
                onValueChange={() => togglePreference(pref.id)}
                trackColor={{ false: colors.divider, true: colors.leafGreen }}
                thumbColor="#fff"
              />
            </View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Security</Text>
          <Pressable style={styles.actionRow} onPress={() => Alert.alert('Change PIN', 'PIN change flow coming soon.')}>
            <Text style={styles.actionText}>Change app PIN</Text>
            <Text style={styles.chevron}>›</Text>
          </Pressable>
          <Pressable style={styles.actionRow} onPress={() => Alert.alert('Two-factor auth', '2FA setup coming soon.')}>
            <Text style={styles.actionText}>Two-factor authentication</Text>
            <Text style={styles.chevron}>›</Text>
          </Pressable>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Data & storage</Text>
          <Pressable style={styles.secondaryBtn} onPress={clearCache}>
            <Text style={styles.secondaryText}>Clear cache</Text>
          </Pressable>
        </View>

        <Pressable style={styles.supportBtn} onPress={contactSupport}>
          <Text style={styles.supportText}>Need help? Contact support</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.backgroundCream },
  container: { paddingHorizontal: spacing.xl, paddingBottom: spacing.xxl },
  title: { fontSize: 24, fontWeight: '800', color: colors.deepForest, marginBottom: spacing.lg },
  section: {
    backgroundColor: '#fff',
    borderRadius: radii.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.divider,
    marginBottom: spacing.lg
  },
  sectionTitle: { fontWeight: '700', color: colors.earthBrown, marginBottom: spacing.md },
  preferenceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.sm
  },
  preferenceLabel: { color: colors.deepForest, fontWeight: '600' },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm
  },
  actionText: { color: colors.deepForest, fontWeight: '600' },
  chevron: { color: colors.textMuted, fontSize: 18 },
  secondaryBtn: {
    marginTop: spacing.md,
    paddingVertical: spacing.md,
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.leafGreen,
    alignItems: 'center'
  },
  secondaryText: { color: colors.leafGreen, fontWeight: '700' },
  supportBtn: {
    marginTop: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: radii.lg,
    alignItems: 'center',
    backgroundColor: colors.leafGreen
  },
  supportText: { color: '#fff', fontWeight: '700' }
});

