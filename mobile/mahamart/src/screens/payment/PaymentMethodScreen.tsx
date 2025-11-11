import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, FlatList, Image, Pressable, Linking, Alert } from 'react-native';
import { colors, spacing, radii } from '../../../src/theme';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useAppState } from '../../store/AppState';

type Props = NativeStackScreenProps<any>;

const UPI_OPTIONS = [
  { id: 'phonepe', name: 'PhonePe', logo: 'https://upload.wikimedia.org/wikipedia/commons/9/99/PhonePe_Logo.png' },
  { id: 'gpay', name: 'Google Pay', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/5a/Google_Pay_Logo.svg' },
  { id: 'paytm', name: 'Paytm', logo: 'https://upload.wikimedia.org/wikipedia/commons/5/55/Paytm_logo.png' },
  { id: 'amazonpay', name: 'Amazon Pay', logo: 'https://upload.wikimedia.org/wikipedia/commons/1/1f/Amazon_Pay_logo.svg' }
];

const CARD_OPTIONS = [
  { id: 'visa', name: 'Visa', logo: 'https://upload.wikimedia.org/wikipedia/commons/4/41/Visa_Logo.png' },
  { id: 'mastercard', name: 'Mastercard', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg' },
  { id: 'rupay', name: 'RuPay', logo: 'https://upload.wikimedia.org/wikipedia/commons/7/77/RuPay.svg' },
  { id: 'amex', name: 'American Express', logo: 'https://upload.wikimedia.org/wikipedia/commons/3/30/American_Express_logo_%282018%29.svg' }
];

export default function PaymentMethodScreen({ navigation }: Props) {
  const [selectedUpi, setSelectedUpi] = useState<string | null>(null);
  const [selectedCard, setSelectedCard] = useState<string | null>(null);
  const [selectedMethod, setSelectedMethod] = useState<'upi' | 'card' | 'cod' | null>(null);
  const { cart } = useAppState();

  const total = useMemo(() => cart.reduce((sum, ci) => sum + ci.product.price * ci.quantity, 0), [cart]);

  const payeeUpiId = 'mahamart@upi';
  const payeeName = 'Maha Mart';

  const openUpiPayment = async (providerId: string) => {
    const txnNote = encodeURIComponent('MahaMart Order');
    const url = `upi://pay?pa=${encodeURIComponent(payeeUpiId)}&pn=${encodeURIComponent(payeeName)}&am=${encodeURIComponent(String(total))}&cu=INR&tn=${txnNote}`;
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        Alert.alert('UPI not available', `Use this UPI ID to pay: ${payeeUpiId}`);
      }
    } catch {
      Alert.alert('Could not open UPI', `Use this UPI ID to pay: ${payeeUpiId}`);
    }
  };

  const proceed = () => {
    if (!selectedMethod) {
      Alert.alert('Choose payment method', 'Select a payment option to continue.');
      return;
    }
    // After choosing a payment method, continue to address to finalize delivery
    navigation.navigate('Address', { paymentMethod: selectedMethod });
  };

  return (
    <View style={styles.container}>
      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>Payable Amount</Text>
        <Text style={styles.total}>₹{total}</Text>
      </View>

      <Text style={styles.heading}>UPI</Text>
      <FlatList
        data={UPI_OPTIONS}
        keyExtractor={(i) => i.id}
        contentContainerStyle={{ paddingHorizontal: spacing.xl, paddingBottom: spacing.md }}
        ItemSeparatorComponent={() => <View style={{ height: spacing.sm }} />}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => {
              setSelectedMethod('upi');
              setSelectedUpi(item.id);
              openUpiPayment(item.id);
            }}
            style={[
              styles.rowOption,
              selectedMethod === 'upi' && selectedUpi === item.id && styles.selected
            ]}
          > 
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Image source={{ uri: item.logo }} style={styles.logo} resizeMode="contain" />
              <Text style={styles.rowText}>{item.name}</Text>
            </View>
            {item.id === 'phonepe' && (
              <Text style={styles.upiId}>{payeeUpiId}</Text>
            )}
          </Pressable>
        )}
      />

      <Text style={[styles.heading, { marginTop: spacing.xl }]}>Cards</Text>
      <FlatList
        data={CARD_OPTIONS}
        keyExtractor={(i) => i.id}
        contentContainerStyle={{ paddingHorizontal: spacing.xl, paddingBottom: spacing.xl }}
        ItemSeparatorComponent={() => <View style={{ height: spacing.sm }} />}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => {
              setSelectedMethod('card');
              setSelectedCard(item.id);
            }}
            style={[
              styles.rowOption,
              selectedMethod === 'card' && selectedCard === item.id && styles.selected
            ]}
          > 
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Image source={{ uri: item.logo }} style={styles.logo} resizeMode="contain" />
              <Text style={styles.rowText}>{item.name}</Text>
            </View>
          </Pressable>
        )}
      />

      <Text style={[styles.heading, { marginTop: spacing.xl }]}>Cash on Delivery</Text>
      <View style={{ paddingHorizontal: spacing.xl }}>
        <Pressable
          onPress={() => {
            setSelectedMethod('cod');
            setSelectedUpi(null);
            setSelectedCard(null);
          }}
          style={[
            styles.rowOption,
            selectedMethod === 'cod' && styles.selected
          ]}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Image
              source={{ uri: 'https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?auto=format&fit=crop&w=640&q=80' }}
              style={[styles.logo, { width: 54 }]}
              resizeMode="cover"
            />
            <View style={{ marginLeft: spacing.md }}>
              <Text style={styles.rowText}>Pay with cash when delivered</Text>
              <Text style={styles.helperText}>Exact change appreciated. Max order value ₹5,000.</Text>
            </View>
          </View>
        </Pressable>
      </View>

      <Pressable onPress={proceed} style={[styles.cta, !selectedMethod && styles.ctaDisabled]}>
        <Text style={styles.ctaText}>Continue</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.backgroundCream, paddingTop: spacing.xl },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: spacing.xl, marginBottom: spacing.md },
  totalLabel: { color: colors.textMuted },
  total: { fontWeight: '800', color: colors.deepForest, fontSize: 18 },
  heading: { marginHorizontal: spacing.xl, marginBottom: spacing.md, fontWeight: '800', color: colors.deepForest },
  option: { backgroundColor: '#fff', borderWidth: 1, borderColor: colors.divider, padding: spacing.md, borderRadius: radii.md, alignItems: 'center', marginRight: spacing.md },
  rowOption: { backgroundColor: '#fff', borderWidth: 1, borderColor: colors.divider, padding: spacing.md, borderRadius: radii.md, marginHorizontal: spacing.xl, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  selected: { borderColor: colors.leafGreen, borderWidth: 2 },
  logo: { width: 64, height: 32, marginBottom: spacing.sm },
  optText: { color: colors.earthBrown, fontWeight: '700' },
  rowText: { color: colors.earthBrown, fontWeight: '700', marginLeft: spacing.md },
  upiId: { color: colors.textMuted, fontWeight: '600' },
  helperText: { color: colors.textMuted, fontSize: 12, marginTop: 4 },
  cta: { backgroundColor: colors.leafGreen, paddingVertical: spacing.md, borderRadius: radii.lg, alignItems: 'center', margin: spacing.xl },
  ctaDisabled: { opacity: 0.6 },
  ctaText: { color: '#fff', fontWeight: '700' }
});


