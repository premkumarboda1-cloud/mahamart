import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Pressable, KeyboardAvoidingView, Platform } from 'react-native';
import { colors, spacing, radii } from '../../../src/theme';
import { useAppState } from '../../store/AppState';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

type Props = NativeStackScreenProps<any>;

export default function LoginScreen({ navigation }: Props) {
  const { startLogin } = useAppState();
  const [phone, setPhone] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');

  const onSubmit = async () => {
    if (!phone || !firstName) return;
    await startLogin(phone.trim(), firstName.trim(), lastName.trim());
    navigation.navigate('OTP');
  };

  // Quick link to Signup
  const goToSignup = () => navigation.navigate('Signup');

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.container}>
      <Text style={styles.title}>Welcome to Maha Mart</Text>
      <Text style={styles.subtitle}>Sign up / Login with your mobile</Text>

      <TextInput placeholder="Mobile number" keyboardType="phone-pad" value={phone} onChangeText={setPhone} style={styles.input} />
      <TextInput placeholder="First name" value={firstName} onChangeText={setFirstName} style={styles.input} />
      <TextInput placeholder="Last name" value={lastName} onChangeText={setLastName} style={styles.input} />

      <Pressable style={styles.cta} onPress={onSubmit}>
        <Text style={styles.ctaText}>Get OTP</Text>
      </Pressable>
      <Pressable onPress={goToSignup} style={{ alignItems: 'center', marginTop: spacing.sm }}>
        <Text style={{ color: colors.earthBrown, fontWeight: '700' }}>New here? Sign up</Text>
      </Pressable>
      <Text style={styles.hint}>Dev OTP: 1234</Text>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.backgroundCream, padding: spacing.xl, justifyContent: 'center' },
  title: { fontSize: 24, fontWeight: '800', color: colors.deepForest, marginBottom: spacing.sm },
  subtitle: { color: colors.textMuted, marginBottom: spacing.xl },
  input: { backgroundColor: '#fff', padding: spacing.md, borderRadius: radii.md, marginBottom: spacing.md, borderWidth: 1, borderColor: colors.divider },
  cta: { backgroundColor: colors.leafGreen, padding: spacing.md, borderRadius: radii.lg, alignItems: 'center', marginTop: spacing.sm },
  ctaText: { color: '#fff', fontWeight: '700' },
  hint: { textAlign: 'center', marginTop: spacing.sm, color: colors.textMuted }
});
