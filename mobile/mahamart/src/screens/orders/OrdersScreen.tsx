import React from 'react';
import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useAppState } from '../../store/AppState';
import { colors, spacing, radii } from '../../../src/theme';

export default function OrdersScreen() {
  const { orders, addresses } = useAppState();

  const renderItem = ({ item }: any) => {
    const addr = addresses.find((a) => a.id === item.addressId);
    const productNames = item.items.slice(0, 2).map((ci: any) => ci.product.name);
    const remaining = item.items.length - productNames.length;
    const date = new Date(item.createdAt).toLocaleDateString(undefined, {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });

    return (
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <View>
            <Text style={styles.orderId}>Order #{item.id}</Text>
            <Text style={styles.orderDate}>{date}</Text>
          </View>
          <View style={styles.statusPill}>
            <MaterialCommunityIcons name="check-circle" size={16} color={colors.leafGreen} />
            <Text style={styles.statusText}>Delivered</Text>
          </View>
        </View>

        <View style={styles.cardSection}>
          <Text style={styles.sectionLabel}>Items</Text>
          <Text style={styles.sectionValue}>
            {productNames.join(', ')}
            {remaining > 0 ? ` +${remaining} more` : ''}
          </Text>
        </View>

        <View style={styles.cardSection}>
          <Text style={styles.sectionLabel}>Deliver to</Text>
          <Text style={styles.sectionValue}>{addr ? addr.addressLine : 'Address removed'}</Text>
        </View>

        <View style={styles.cardFooter}>
          <View>
            <Text style={styles.totalLabel}>Total Paid</Text>
            <Text style={styles.totalValue}>₹{item.total}</Text>
          </View>
          <View style={styles.cardActions}>
            <Pressable style={styles.actionBtn}>
              <MaterialCommunityIcons name="download" size={16} color={colors.deepForest} />
              <Text style={styles.actionText}>Invoice</Text>
            </Pressable>
            <Pressable style={styles.primaryBtn}>
              <Text style={styles.primaryText}>Reorder</Text>
            </Pressable>
          </View>
        </View>
      </View>
    );
  };

  const renderEmpty = () => (
    <View style={styles.emptyState}>
      <View style={styles.emptyIcon}>
        <MaterialCommunityIcons name="clipboard-text-outline" size={32} color={colors.leafGreen} />
      </View>
      <Text style={styles.emptyTitle}>No orders yet</Text>
      <Text style={styles.emptySubtitle}>When you place an order, you’ll see it listed here.</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.safe}>
      <FlatList
        data={orders}
        keyExtractor={(o) => o.id}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={(
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Your Orders</Text>
            <Text style={styles.headerSubtitle}>Track and manage your past purchases.</Text>
          </View>
        )}
        renderItem={renderItem}
        ListEmptyComponent={renderEmpty}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.backgroundCream },
  listContent: { paddingHorizontal: spacing.xl, paddingBottom: spacing.xl },
  header: { paddingTop: spacing.lg, paddingBottom: spacing.md },
  headerTitle: { fontSize: 24, fontWeight: '800', color: colors.deepForest },
  headerSubtitle: { color: colors.textMuted, marginTop: spacing.xs },
  card: {
    backgroundColor: '#fff',
    borderRadius: radii.lg,
    borderWidth: 1,
    borderColor: colors.divider,
    padding: spacing.lg,
    marginBottom: spacing.lg,
    gap: spacing.md
  },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  orderId: { fontWeight: '800', color: colors.deepForest },
  orderDate: { color: colors.textMuted, marginTop: spacing.xs },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ECF6ED',
    borderRadius: radii.lg,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    gap: spacing.xs
  },
  statusText: { color: colors.leafGreen, fontWeight: '700', fontSize: 12 },
  cardSection: { gap: spacing.xs },
  sectionLabel: { color: colors.textMuted, fontSize: 12, textTransform: 'uppercase', letterSpacing: 0.4 },
  sectionValue: { color: colors.deepForest, fontWeight: '600' },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  totalLabel: { color: colors.textMuted, fontSize: 12 },
  totalValue: { color: colors.deepForest, fontWeight: '800', fontSize: 16 },
  cardActions: { flexDirection: 'row', gap: spacing.sm },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.backgroundCream,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radii.lg,
    gap: spacing.xs
  },
  actionText: { color: colors.deepForest, fontWeight: '600', fontSize: 12 },
  primaryBtn: {
    backgroundColor: colors.leafGreen,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: radii.lg
  },
  primaryText: { color: '#fff', fontWeight: '700', fontSize: 12 },
  emptyState: { alignItems: 'center', marginTop: spacing.xxl },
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
  emptySubtitle: { color: colors.textMuted, marginTop: spacing.xs, textAlign: 'center', paddingHorizontal: spacing.lg }
});
