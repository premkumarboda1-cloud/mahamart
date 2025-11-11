import React from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Pressable,
  Image
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, spacing, radii } from '../../../src/theme';
import { useAppState } from '../../store/AppState';

export default function CartScreen() {
  const { cart, updateQty, clearCart } = useAppState();
  const navigation = useNavigation<any>();
  const tabNavigation = navigation.getParent?.();
  const rootNavigation = tabNavigation?.getParent?.() ?? navigation;

  const subtotal = cart.reduce((sum, ci) => sum + ci.product.price * ci.quantity, 0);
  const delivery = subtotal > 0 ? 0 : 0;
  const grandTotal = subtotal + delivery;
  const totalItems = cart.reduce((sum, ci) => sum + ci.quantity, 0);

  const renderItem = ({ item }: any) => {
    const lineTotal = item.product.price * item.quantity;
    const imageSource = item.product.imageUrl
      ? { uri: item.product.imageUrl }
      : require('../../../assets/icon.png');

    return (
      <View style={styles.itemCard}>
        <Image source={imageSource} style={styles.itemImage} resizeMode="cover" />
        <View style={styles.itemContent}>
          <Text style={styles.itemName} numberOfLines={2}>{item.product.name}</Text>
          <Text style={styles.itemMeta}>₹{item.product.price} • {item.quantity} {item.quantity > 1 ? 'pcs' : 'pc'}</Text>
          <View style={styles.stepper}>
            <Pressable
              onPress={() => updateQty(item.product.id, item.quantity - 1)}
              style={styles.stepperBtn}
            >
              <MaterialCommunityIcons name="minus" size={16} color="#fff" />
            </Pressable>
            <Text style={styles.stepperValue}>{item.quantity}</Text>
            <Pressable
              onPress={() => updateQty(item.product.id, item.quantity + 1)}
              style={styles.stepperBtn}
            >
              <MaterialCommunityIcons name="plus" size={16} color="#fff" />
            </Pressable>
          </View>
        </View>
        <View style={styles.itemTotal}>
          <Text style={styles.itemTotalLabel}>Total</Text>
          <Text style={styles.itemTotalValue}>₹{lineTotal}</Text>
        </View>
      </View>
    );
  };

  const renderSummary = () => {
    if (!cart.length) return null;
    return (
      <View style={styles.summaryCard}>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Subtotal</Text>
          <Text style={styles.summaryValue}>₹{subtotal}</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Delivery</Text>
          <Text style={styles.summaryValue}>{delivery === 0 ? 'Free' : `₹${delivery}`}</Text>
        </View>
        <View style={styles.summaryDivider} />
        <View style={styles.summaryRow}>
          <Text style={styles.summaryTotalLabel}>Grand Total</Text>
          <Text style={styles.summaryTotalValue}>₹{grandTotal}</Text>
        </View>
      </View>
    );
  };

  const renderEmpty = () => (
    <View style={styles.emptyState}>
      <View style={styles.emptyIcon}>
        <MaterialCommunityIcons name="cart-off" size={32} color={colors.leafGreen} />
      </View>
      <Text style={styles.emptyTitle}>Your cart is empty</Text>
      <Text style={styles.emptySubtitle}>Add items to your cart to see them here.</Text>
      <Pressable
        style={styles.emptyButton}
        onPress={() => tabNavigation?.navigate?.('Home' as never)}
      >
        <Text style={styles.emptyButtonText}>Browse products</Text>
      </Pressable>
    </View>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <FlatList
          data={cart}
          keyExtractor={(item) => item.product.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContent}
          ListHeaderComponent={(
            <View style={styles.header}>
              <View>
                <Text style={styles.headerTitle}>Your Cart</Text>
                <Text style={styles.headerSubtitle}>
                  {totalItems} {totalItems === 1 ? 'item' : 'items'} • ₹{subtotal}
                </Text>
              </View>
              {!!cart.length && (
                <Pressable onPress={clearCart}>
                  <Text style={styles.clearText}>Clear all</Text>
                </Pressable>
              )}
            </View>
          )}
          ListFooterComponent={renderSummary}
          ListEmptyComponent={renderEmpty}
        />

        {!!cart.length && (
          <View style={styles.bottomBar}>
            <View>
              <Text style={styles.bottomLabel}>Payable</Text>
              <Text style={styles.bottomValue}>₹{grandTotal}</Text>
            </View>
            <Pressable
              style={styles.checkoutBtn}
              onPress={() => rootNavigation.navigate('Payment' as never)}
            >
              <Text style={styles.checkoutText}>Proceed to pay</Text>
              <MaterialCommunityIcons name="arrow-right" size={18} color="#fff" />
            </Pressable>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.backgroundCream },
  container: { flex: 1 },
  listContent: { paddingHorizontal: spacing.xl, paddingBottom: spacing.xl * 2 },
  header: {
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  headerTitle: { fontSize: 24, fontWeight: '800', color: colors.deepForest },
  headerSubtitle: { color: colors.textMuted, marginTop: spacing.xs },
  itemCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.divider,
    padding: spacing.md,
    marginBottom: spacing.md,
    alignItems: 'center',
    gap: spacing.md
  },
  itemImage: { width: 60, height: 60, borderRadius: radii.md, backgroundColor: colors.backgroundCream },
  itemContent: { flex: 1 },
  itemName: { fontWeight: '700', color: colors.deepForest },
  itemMeta: { marginTop: spacing.xs, color: colors.textMuted, fontSize: 12 },
  stepper: { flexDirection: 'row', alignItems: 'center', marginTop: spacing.sm },
  stepperBtn: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.leafGreen,
    alignItems: 'center',
    justifyContent: 'center'
  },
  stepperValue: { marginHorizontal: spacing.md, fontWeight: '700', color: colors.deepForest },
  itemTotal: { alignItems: 'flex-end' },
  itemTotalLabel: { color: colors.textMuted, fontSize: 12 },
  itemTotalValue: { marginTop: spacing.xs, fontWeight: '800', color: colors.deepForest },
  summaryCard: {
    backgroundColor: '#fff',
    borderRadius: radii.lg,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.divider,
    marginTop: spacing.xl
  },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.sm },
  summaryLabel: { color: colors.textMuted },
  summaryValue: { color: colors.deepForest, fontWeight: '600' },
  summaryDivider: { height: 1, backgroundColor: colors.divider, marginVertical: spacing.sm },
  summaryTotalLabel: { fontWeight: '800', color: colors.deepForest },
  summaryTotalValue: { fontWeight: '800', color: colors.leafGreen },
  bottomBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: colors.divider
  },
  bottomLabel: { color: colors.textMuted, fontSize: 12 },
  bottomValue: { fontWeight: '800', fontSize: 18, color: colors.deepForest },
  checkoutBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.leafGreen,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    borderRadius: radii.lg,
    gap: spacing.xs
  },
  checkoutText: { color: '#fff', fontWeight: '700', marginRight: spacing.xs },
  clearText: { color: colors.textMuted, fontWeight: '600' },
  emptyState: {
    alignItems: 'center',
    marginTop: spacing.xxl
  },
  emptyIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#ECF6ED',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.md
  },
  emptyTitle: { fontSize: 18, fontWeight: '700', color: colors.deepForest },
  emptySubtitle: { color: colors.textMuted, marginTop: spacing.xs, textAlign: 'center', paddingHorizontal: spacing.lg },
  emptyButton: {
    marginTop: spacing.lg,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    backgroundColor: colors.leafGreen,
    borderRadius: radii.lg
  },
  emptyButtonText: { color: '#fff', fontWeight: '700' }
});