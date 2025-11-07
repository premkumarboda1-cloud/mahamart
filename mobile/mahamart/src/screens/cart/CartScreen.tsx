import React from 'react';
import { View, Text, FlatList, StyleSheet, Pressable } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { colors, spacing, radii } from '../../../src/theme';
import { useAppState } from '../../store/AppState';

export default function CartScreen() {
  const { cart, updateQty, clearCart } = useAppState();
  const navigation = useNavigation();
  const total = cart.reduce((sum, ci) => sum + ci.product.price * ci.quantity, 0);

  return (
    <View style={styles.container}>
      <FlatList
        data={cart}
        keyExtractor={(item) => item.product.id}
        contentContainerStyle={{ padding: spacing.xl }}
        ListEmptyComponent={<Text style={styles.empty}>Your cart is empty.</Text>}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={styles.name}>{item.product.name}</Text>
            <View style={styles.qtyRow}>
              <Pressable onPress={() => updateQty(item.product.id, item.quantity - 1)} style={styles.qtyBtn}><Text>-</Text></Pressable>
              <Text style={styles.qtyText}>{item.quantity}</Text>
              <Pressable onPress={() => updateQty(item.product.id, item.quantity + 1)} style={styles.qtyBtn}><Text>+</Text></Pressable>
            </View>
            <Text style={styles.price}>₹{item.product.price * item.quantity}</Text>
          </View>
        )}
      />

      <View style={styles.footer}>
        <View>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.total}>₹{total}</Text>
        </View>
        <Pressable style={styles.cta} onPress={() => navigation.navigate('Payment' as never)} disabled={!cart.length}>
          <Text style={styles.ctaText}>Checkout</Text>
        </Pressable>
      </View>
      {!!cart.length && (
        <Pressable onPress={clearCart} style={styles.clearBtn}><Text style={styles.clearText}>Clear cart</Text></Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.backgroundCream },
  empty: { textAlign: 'center', color: colors.textMuted, marginTop: spacing.xl },
  row: { backgroundColor: '#fff', padding: spacing.md, marginBottom: spacing.sm, marginHorizontal: spacing.xl, borderRadius: radii.md, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  name: { flex: 1, marginRight: spacing.sm, color: colors.deepForest },
  qtyRow: { flexDirection: 'row', alignItems: 'center' },
  qtyBtn: { width: 28, height: 28, borderRadius: 14, borderWidth: 1, borderColor: colors.divider, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' },
  qtyText: { marginHorizontal: spacing.sm },
  price: { fontWeight: '700', color: colors.leafGreen, marginLeft: spacing.sm },
  footer: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: spacing.xl, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: colors.divider },
  totalLabel: { color: colors.textMuted },
  total: { fontWeight: '800', fontSize: 18, color: colors.deepForest },
  cta: { backgroundColor: colors.leafGreen, paddingVertical: spacing.md, paddingHorizontal: spacing.xl, borderRadius: radii.lg },
  ctaText: { color: '#fff', fontWeight: '700' },
  clearBtn: { alignSelf: 'center', marginBottom: spacing.lg },
  clearText: { color: colors.textMuted }
});




