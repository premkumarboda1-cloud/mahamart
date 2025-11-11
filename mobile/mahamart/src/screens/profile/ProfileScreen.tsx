import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, radii } from '../../../src/theme';
import { useAppState } from '../../store/AppState';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

type Props = NativeStackScreenProps<any>;

export default function ProfileScreen({ navigation }: Props) {
  const { user, logout } = useAppState();

  if (!user) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.container}>
          <Text style={styles.title}>You are not logged in</Text>
          <Pressable onPress={() => navigation.navigate('Login')} style={styles.cta}>
            <Text style={styles.ctaText}>Login</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.title}>Profile</Text>
        <View style={styles.card}>
          <Text style={styles.label}>Name</Text>
          <Text style={styles.value}>{user.firstName} {user.lastName}</Text>
          <Text style={[styles.label, { marginTop: spacing.md }]}>Mobile</Text>
          <Text style={styles.value}>{user.phone}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>
          <Pressable style={styles.row} onPress={() => navigation.navigate('Settings')}>
            <Text style={styles.rowLabel}>Settings</Text>
            <Text style={styles.chevron}>›</Text>
          </Pressable>
          <Pressable style={styles.row} onPress={() => navigation.navigate('HelpSupport')}>
            <Text style={styles.rowLabel}>Help & Support</Text>
            <Text style={styles.chevron}>›</Text>
          </Pressable>
        </View>

        <Pressable onPress={logout} style={[styles.cta, { backgroundColor: '#c62828' }]}>
          <Text style={styles.ctaText}>Logout</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.backgroundCream },
  container: { flex: 1, padding: spacing.xl },
  title: { fontSize: 22, fontWeight: '800', color: colors.deepForest, marginBottom: spacing.lg },
  card: { backgroundColor: '#fff', borderRadius: radii.lg, borderWidth: 1, borderColor: colors.divider, padding: spacing.xl },
  label: { color: colors.textMuted, fontWeight: '700' },
  value: { color: colors.deepForest, fontWeight: '700', marginTop: 2 },
  section: {
    marginTop: spacing.xl,
    backgroundColor: '#fff',
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.divider,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md
  },
  sectionTitle: { color: colors.textMuted, fontWeight: '700', marginBottom: spacing.sm },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm
  },
  rowLabel: { color: colors.deepForest, fontWeight: '600' },
  chevron: { color: colors.textMuted, fontSize: 18 },
  cta: { marginTop: spacing.xl, backgroundColor: colors.leafGreen, paddingVertical: spacing.md, borderRadius: radii.lg, alignItems: 'center' },
  ctaText: { color: '#fff', fontWeight: '700' }
});
