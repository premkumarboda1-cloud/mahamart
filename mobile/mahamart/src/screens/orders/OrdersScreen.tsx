import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { useAppState } from '../../store/AppState';
import { colors, spacing, radii } from '../../../src/theme';

export default function OrdersScreen() {
  const { orders, addresses } = useAppState();
  return (
    <View style={styles.container}>
      <FlatList
        data={orders}
        keyExtractor={(o) => o.id}
        contentContainerStyle={{ padding: spacing.xl }}
        ListEmptyComponent={<Text style={styles.muted}>No orders yet.</Text>}
        renderItem={({ item }) => {
          const addr = addresses.find(a => a.id === item.addressId);
          return (
            <View style={styles.card}>
              <Text style={styles.title}>Order #{item.id}</Text>
              <Text style={styles.sub}>On {new Date(item.createdAt).toLocaleString()}</Text>
              <Text style={styles.sub}>{addr ? addr.addressLine : 'Address removed'}</Text>
              <Text style={styles.total}>Total: ₹{item.total}</Text>
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.backgroundCream },
  muted: { textAlign: 'center', color: colors.textMuted, marginTop: spacing.xl },
  card: { backgroundColor: '#fff', padding: spacing.md, borderRadius: radii.md, marginBottom: spacing.md, borderWidth: 1, borderColor: colors.divider },
  title: { fontWeight: '800', color: colors.deepForest },
  sub: { color: colors.textMuted, marginTop: 2 },
  total: { marginTop: spacing.sm, fontWeight: '800', color: colors.leafGreen }
});





