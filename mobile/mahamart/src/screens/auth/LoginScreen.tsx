import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Pressable, KeyboardAvoidingView, Platform, ImageBackground, Image, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, radii } from '../../../src/theme';
import { useAppState } from '../../store/AppState';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

type Props = NativeStackScreenProps<any>;

export default function LoginScreen({ navigation }: Props) {
  const { startLogin } = useAppState();
  const [phone, setPhone] = useState('');

  const onSubmit = async () => {
    if (!phone) return;
    try {
      await startLogin(phone.trim(), '', '');
      navigation.navigate('OTP', { flow: 'login' });
    } catch (error: any) {
      Alert.alert('Login failed', error.message ?? 'Unable to send OTP. Please try again.');
    }
  };

  const goToSignup = () => navigation.navigate('Signup');

  return (
    <ImageBackground
      source={require('../../../assets/mahamartlogo.jpg')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.flex}>
          <SafeAreaView style={styles.safeContent}>
            <View style={styles.card}>
              <Image source={require('../../../assets/mahamartlogo.jpg')} style={styles.logo} resizeMode="contain" />
              <Text style={styles.title}>Welcome back</Text>
              <Text style={styles.subtitle}>Sign in to continue shopping with Maha Mart</Text>

              <TextInput
                placeholder="Mobile number"
                keyboardType="phone-pad"
                value={phone}
                onChangeText={setPhone}
                style={styles.input}
              />

              <Pressable style={styles.cta} onPress={onSubmit}>
                <Text style={styles.ctaText}>Get OTP</Text>
              </Pressable>
              <Pressable onPress={goToSignup} style={styles.link}>
                <Text style={styles.linkText}>New here? Sign up</Text>
              </Pressable>
              <Text style={styles.hint}>Dev OTP: 1234</Text>
            </View>
          </SafeAreaView>
        </KeyboardAvoidingView>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  overlay: { flex: 1, backgroundColor: 'rgba(247, 243, 233, 0.85)' },
  flex: { flex: 1 },
  safeContent: { flex: 1, paddingHorizontal: spacing.xl, justifyContent: 'center' },
  card: {
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderRadius: radii.xl,
    padding: spacing.xl,
    borderWidth: 1,
    borderColor: colors.divider,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 12 },
    elevation: 4
  },
  logo: {
    width: 72,
    height: 72,
    borderRadius: radii.lg,
    alignSelf: 'center',
    marginBottom: spacing.md
  },
  title: { fontSize: 26, fontWeight: '800', color: colors.deepForest, textAlign: 'center' },
  subtitle: { color: colors.textMuted, marginTop: spacing.xs, marginBottom: spacing.xl, textAlign: 'center' },
  input: {
    backgroundColor: '#fff',
    padding: spacing.md,
    borderRadius: radii.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.divider
  },
  cta: {
    backgroundColor: colors.leafGreen,
    padding: spacing.md,
    borderRadius: radii.lg,
    alignItems: 'center',
    marginTop: spacing.sm
  },
  ctaText: { color: '#fff', fontWeight: '700' },
  link: { alignItems: 'center', marginTop: spacing.md },
  linkText: { color: colors.earthBrown, fontWeight: '700' },
  hint: { textAlign: 'center', marginTop: spacing.md, color: colors.textMuted }
});
