import React, { useMemo } from 'react';
import { View, Text, Image, StyleSheet, Pressable, ScrollView } from 'react-native';
import { colors, spacing, radii } from '../../src/theme';
import { useAppState, Product } from '../store/AppState';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

type Props = NativeStackScreenProps<any>;

export default function ProductDetailsScreen({ route, navigation }: Props) {
  const { product } = route.params as { product: Product };
  const { isAuthenticated, cart, addToCart, updateQty, enqueueAddToCart } = useAppState();
  const tabNavigation = navigation.getParent?.();
  const rootNavigation = tabNavigation?.getParent?.();

  const qty = useMemo(() => cart.find(ci => ci.product.id === product.id)?.quantity ?? 0, [cart, product.id]);

  const handleAdd = () => {
    if (!isAuthenticated) {
      enqueueAddToCart(product);
      rootNavigation?.navigate('Login');
      return;
    }
    addToCart(product);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: spacing.xxl }}>
      {product.imageUrl && (
        <Image source={{ uri: product.imageUrl }} style={styles.image} resizeMode="cover" />
      )}
      <View style={styles.content}>
        <Text style={styles.title}>{product.name}</Text>
        <Text style={styles.price}>₹{product.price}</Text>
        {!!product.category && <Text style={styles.category}>{product.category}</Text>}

        <View style={{ height: spacing.lg }} />

        {qty > 0 ? (
          <View style={styles.row}>
            <Pressable onPress={() => updateQty(product.id, qty - 1)} style={styles.qtyBtn}><Text style={styles.qtyText}>-</Text></Pressable>
            <Text style={styles.qtyCount}>{qty}</Text>
            <Pressable onPress={() => updateQty(product.id, qty + 1)} style={styles.qtyBtn}><Text style={styles.qtyText}>+</Text></Pressable>
          </View>
        ) : (
          <Pressable onPress={handleAdd} style={styles.cta}><Text style={styles.ctaText}>Add to Cart</Text></Pressable>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.backgroundCream },
  image: { width: '100%', height: 260, backgroundColor: '#eee' },
  content: { backgroundColor: '#fff', margin: spacing.xl, padding: spacing.xl, borderRadius: radii.lg, borderWidth: 1, borderColor: colors.divider },
  title: { fontSize: 20, fontWeight: '800', color: colors.deepForest },
  price: { marginTop: spacing.sm, fontWeight: '800', color: colors.leafGreen },
  category: { marginTop: spacing.sm, color: colors.textMuted },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center' },
  qtyBtn: { backgroundColor: colors.leafGreen, width: 42, height: 42, borderRadius: 999, alignItems: 'center', justifyContent: 'center' },
  qtyText: { color: '#fff', fontSize: 18, fontWeight: '800' },
  qtyCount: { marginHorizontal: spacing.lg, fontWeight: '800', color: colors.deepForest },
  cta: { backgroundColor: colors.leafGreen, paddingVertical: spacing.md, borderRadius: radii.lg, alignItems: 'center' },
  ctaText: { color: '#fff', fontWeight: '700' }
});


