import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { colors, spacing, radii } from '../../../src/theme';
import { useAppState } from '../../store/AppState';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

type Props = NativeStackScreenProps<any>;

export default function ProfileScreen({ navigation }: Props) {
  const { user, logout } = useAppState();

  if (!user) {
    return (
      <View style={styles.container}> 
        <Text style={styles.title}>You are not logged in</Text>
        <Pressable onPress={() => navigation.navigate('Login')} style={styles.cta}><Text style={styles.ctaText}>Login</Text></Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Profile</Text>
      <View style={styles.card}>
        <Text style={styles.label}>Name</Text>
        <Text style={styles.value}>{user.firstName} {user.lastName}</Text>
        <Text style={[styles.label, { marginTop: spacing.md }]}>Mobile</Text>
        <Text style={styles.value}>{user.phone}</Text>
      </View>
      <Pressable onPress={logout} style={[styles.cta, { backgroundColor: '#c62828' }]}>
        <Text style={styles.ctaText}>Logout</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.backgroundCream, padding: spacing.xl },
  title: { fontSize: 22, fontWeight: '800', color: colors.deepForest, marginBottom: spacing.lg },
  card: { backgroundColor: '#fff', borderRadius: radii.lg, borderWidth: 1, borderColor: colors.divider, padding: spacing.xl },
  label: { color: colors.textMuted, fontWeight: '700' },
  value: { color: colors.deepForest, fontWeight: '700', marginTop: 2 },
  cta: { marginTop: spacing.xl, backgroundColor: colors.leafGreen, paddingVertical: spacing.md, borderRadius: radii.lg, alignItems: 'center' },
  ctaText: { color: '#fff', fontWeight: '700' }
});


