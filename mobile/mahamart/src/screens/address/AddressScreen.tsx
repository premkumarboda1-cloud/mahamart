import React, { useMemo, useState } from 'react';
import { View, Text, TextInput, StyleSheet, FlatList, Pressable, Alert } from 'react-native';
import * as Location from 'expo-location';
import { useRoute } from '@react-navigation/native';
import { colors, spacing, radii } from '../../../src/theme';
import { useAppState, Address } from '../../store/AppState';

const PAYMENT_LABELS: Record<string, string> = {
  upi: 'UPI',
  card: 'Credit / Debit Card',
  cod: 'Cash on Delivery'
};

export default function AddressScreen() {
  const route = useRoute<any>();
  const paymentMethod = route.params?.paymentMethod as 'upi' | 'card' | 'cod' | undefined;
  const { addresses, upsertAddress, setDefaultAddress, placeOrder, cart } = useAppState();
  const [label, setLabel] = useState('Home');
  const [addressLine, setAddressLine] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostal] = useState('');
  const [coords, setCoords] = useState<{ latitude?: number; longitude?: number }>({});
  const paymentLabel = useMemo(() => (paymentMethod ? PAYMENT_LABELS[paymentMethod] ?? 'Selected Method' : undefined), [paymentMethod]);

  const useCurrentLocation = async () => {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission required', 'Location permission is needed to fetch GPS coordinates.');
      return;
    }
    const pos = await Location.getCurrentPositionAsync({});
    setCoords({ latitude: pos.coords.latitude, longitude: pos.coords.longitude });
  };

  const onSave = () => {
    if (!addressLine) return;
    const payload: Omit<Address, 'id'> = { label, addressLine, city, postalCode, ...coords, isDefault: !addresses.length };
    upsertAddress(payload);
    setAddressLine('');
    setCity('');
    setPostal('');
  };

  const onCheckout = async (id?: string) => {
    const activeId = id || addresses.find(a => a.isDefault)?.id;
    if (!activeId) {
      Alert.alert('Add address', 'Please add or select an address to place order.');
      return;
    }
    if (!cart.length) {
      Alert.alert('Cart empty', 'Add some products before ordering.');
      return;
    }
    if (!paymentMethod) {
      Alert.alert('Choose payment', 'Please select a payment method before placing an order.');
      return;
    }
    const order = await placeOrder(activeId);
    Alert.alert('Order placed', `Order #${order.id} has been placed!\nPayment: ${PAYMENT_LABELS[paymentMethod]}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Saved Addresses</Text>
      <FlatList
        data={addresses}
        keyExtractor={(a) => a.id}
        contentContainerStyle={{ paddingHorizontal: spacing.xl }}
        ListEmptyComponent={<Text style={styles.muted}>No addresses yet.</Text>}
        renderItem={({ item }) => (
          <View style={styles.addrCard}>
            <Text style={styles.addrTitle}>{item.label}{item.isDefault ? ' • Default' : ''}</Text>
            <Text style={styles.addrLine}>{item.addressLine}{item.city ? `, ${item.city}` : ''}{item.postalCode ? ` - ${item.postalCode}` : ''}</Text>
            {item.latitude && item.longitude && (
              <Text style={styles.coords}>Lat: {item.latitude.toFixed(4)}  Lng: {item.longitude.toFixed(4)}</Text>
            )}
            <View style={{ flexDirection: 'row', gap: spacing.sm, marginTop: spacing.sm }}>
              {!item.isDefault && (
                <Pressable onPress={() => setDefaultAddress(item.id)} style={styles.secondary}>
                  <Text style={styles.secondaryText}>Make Default</Text>
                </Pressable>
              )}
              <Pressable onPress={() => onCheckout(item.id)} style={styles.primary}>
                <Text style={styles.primaryText}>Deliver Here</Text>
              </Pressable>
            </View>
          </View>
        )}
      />

      <View style={styles.form}>
        {paymentLabel && (
          <View style={styles.paymentBox}>
            <Text style={styles.paymentTitle}>Payment Method</Text>
            <Text style={styles.paymentValue}>{paymentLabel}</Text>
          </View>
        )}
        <Text style={styles.title}>Add New Address</Text>
        <TextInput placeholder="Label (Home/Work)" value={label} onChangeText={setLabel} style={styles.input} />
        <TextInput placeholder="Address line" value={addressLine} onChangeText={setAddressLine} style={styles.input} />
        <TextInput placeholder="City" value={city} onChangeText={setCity} style={styles.input} />
        <TextInput placeholder="PIN code" value={postalCode} onChangeText={setPostal} keyboardType="number-pad" style={styles.input} />
        <View style={{ flexDirection: 'row', gap: spacing.sm }}>
          <Pressable onPress={useCurrentLocation} style={styles.secondary}><Text style={styles.secondaryText}>Use GPS</Text></Pressable>
          <Pressable onPress={onSave} style={styles.primary}><Text style={styles.primaryText}>Save</Text></Pressable>
        </View>
        <Pressable onPress={() => onCheckout()} style={[styles.primary, { marginTop: spacing.md }]}>
          <Text style={styles.primaryText}>Place Order</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.backgroundCream, paddingTop: spacing.md },
  title: { marginHorizontal: spacing.xl, marginBottom: spacing.sm, fontWeight: '800', color: colors.deepForest },
  muted: { color: colors.textMuted, textAlign: 'center', marginVertical: spacing.md },
  addrCard: { backgroundColor: '#fff', marginHorizontal: spacing.xl, marginBottom: spacing.md, borderRadius: radii.md, padding: spacing.md, borderWidth: 1, borderColor: colors.divider },
  addrTitle: { fontWeight: '700', color: colors.earthBrown },
  addrLine: { marginTop: 4, color: colors.deepForest },
  coords: { marginTop: 4, color: colors.textMuted },
  form: { backgroundColor: '#fff', margin: spacing.xl, borderRadius: radii.lg, padding: spacing.xl, borderWidth: 1, borderColor: colors.divider },
  input: { backgroundColor: '#fff', padding: spacing.md, borderRadius: radii.md, borderWidth: 1, borderColor: colors.divider, marginBottom: spacing.sm },
  primary: { backgroundColor: colors.leafGreen, paddingVertical: spacing.md, paddingHorizontal: spacing.lg, borderRadius: radii.lg, alignItems: 'center' },
  primaryText: { color: '#fff', fontWeight: '700' },
  secondary: { backgroundColor: colors.chipBg, paddingVertical: spacing.md, paddingHorizontal: spacing.lg, borderRadius: radii.lg, alignItems: 'center' },
  secondaryText: { color: colors.earthBrown, fontWeight: '700' },
  paymentBox: { marginBottom: spacing.lg, padding: spacing.md, borderRadius: radii.md, backgroundColor: colors.chipBg },
  paymentTitle: { color: colors.textMuted, fontWeight: '700', marginBottom: 4 },
  paymentValue: { color: colors.deepForest, fontWeight: '800' }
});





