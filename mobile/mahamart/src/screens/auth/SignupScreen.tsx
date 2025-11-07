import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Pressable, KeyboardAvoidingView, Platform } from 'react-native';
import { colors, spacing, radii } from '../../../src/theme';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

type Props = NativeStackScreenProps<any>;

export default function SignupScreen({ navigation }: Props) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');

  const onSignup = () => {
    navigation.navigate('Login');
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.container}>
      <Text style={styles.title}>Create your account</Text>
      <Text style={styles.subtitle}>Sign up to continue shopping</Text>

      <TextInput placeholder="First name" value={firstName} onChangeText={setFirstName} style={styles.input} />
      <TextInput placeholder="Last name" value={lastName} onChangeText={setLastName} style={styles.input} />
      <TextInput placeholder="Mobile number" keyboardType="phone-pad" value={mobile} onChangeText={setMobile} style={styles.input} />
      <TextInput placeholder="Email (optional)" keyboardType="email-address" value={email} onChangeText={setEmail} style={styles.input} />

      <Pressable style={styles.cta} onPress={onSignup}>
        <Text style={styles.ctaText}>Sign Up</Text>
      </Pressable>

      <Pressable onPress={() => navigation.navigate('Login')} style={styles.linkBtn}>
        <Text style={styles.linkText}>Already have an account? Login</Text>
      </Pressable>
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
  linkBtn: { alignItems: 'center', marginTop: spacing.md },
  linkText: { color: colors.earthBrown, fontWeight: '700' }
});


