import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Pressable, Alert } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { colors, spacing, radii } from '../../../src/theme';
import { useAppState } from '../../store/AppState';

type RouteParams = {
  flow?: 'login' | 'signup';
  name?: string;
};

export default function OtpScreen() {
  const navigation = useNavigation<any>();
  const { params } = useRoute<any>();
  const { flow = 'login', name } = (params ?? {}) as RouteParams;
  const { verifyOtp } = useAppState();
  const [otp, setOtp] = useState('');
  const [error, setError] = useState('');

  const onVerify = async () => {
    const ok = await verifyOtp(otp.trim());
    if (!ok) {
      setError('Invalid OTP. Hint: 1234 (dev)');
      return;
    }
    Alert.alert('Success', `Welcome ${name ?? ''}!`, [
      {
        text: 'Continue',
        onPress: () => navigation.reset({ index: 0, routes: [{ name: 'Main' }] })
      }
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Enter OTP</Text>
      <TextInput
        placeholder="4-digit code"
        keyboardType="number-pad"
        value={otp}
        onChangeText={setOtp}
        maxLength={4}
        style={styles.input}
      />
      {!!error && <Text style={styles.error}>{error}</Text>}
      <Pressable style={styles.cta} onPress={onVerify}>
        <Text style={styles.ctaText}>Verify</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.backgroundCream, padding: spacing.xl, justifyContent: 'center' },
  title: { fontSize: 22, fontWeight: '800', color: colors.deepForest, marginBottom: spacing.lg },
  input: { backgroundColor: '#fff', padding: spacing.md, borderRadius: radii.md, borderWidth: 1, borderColor: colors.divider },
  error: { color: 'crimson', marginTop: spacing.sm },
  cta: { backgroundColor: colors.leafGreen, padding: spacing.md, borderRadius: radii.lg, alignItems: 'center', marginTop: spacing.lg },
  ctaText: { color: '#fff', fontWeight: '700' }
});
