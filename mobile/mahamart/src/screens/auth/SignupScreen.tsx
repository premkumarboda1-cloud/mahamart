import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Pressable, KeyboardAvoidingView, Platform, ImageBackground, Image, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, radii } from '../../../src/theme';
import { useAppState } from '../../store/AppState';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

type Props = NativeStackScreenProps<any>;

export default function SignupScreen({ navigation }: Props) {
  const { startLogin } = useAppState();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');

  const onSignup = async () => {
    if (!mobile || !firstName) {
      Alert.alert('Incomplete details', 'Please provide at least your mobile number and first name.');
      return;
    }
    try {
      await startLogin(mobile.trim(), firstName.trim(), lastName.trim());
      navigation.navigate('OTP', { flow: 'signup', name: firstName.trim() });
    } catch (error: any) {
      Alert.alert('Signup failed', error.message ?? 'Unable to send OTP. Please try again.');
    }
  };

  return (
    <ImageBackground
      source={require('../../../assets/mahamartlogo.jpg')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
          <SafeAreaView style={styles.safeContent}>
            <View style={styles.card}>
              <Image source={require('../../../assets/mahamartlogo.jpg')} style={styles.logo} resizeMode="contain" />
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
            </View>
          </SafeAreaView>
        </KeyboardAvoidingView>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.backgroundCream },
  background: { flex: 1 },
  overlay: { flex: 1, backgroundColor: 'rgba(247, 243, 233, 0.85)' },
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
  cta: { backgroundColor: colors.leafGreen, padding: spacing.md, borderRadius: radii.lg, alignItems: 'center', marginTop: spacing.sm },
  ctaText: { color: '#fff', fontWeight: '700' },
  linkBtn: { alignItems: 'center', marginTop: spacing.md },
  linkText: { color: colors.earthBrown, fontWeight: '700' }
});


