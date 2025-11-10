import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { spacing, colors } from '../theme';
import { PRODUCTS } from '../data/products';
import ProductCard from '../components/ProductCard';
import { useAppState } from '../store/AppState';

export default function ProductsScreen() {
  const { addToCart } = useAppState();
  return (
    <View style={styles.container}>
      <FlatList
        contentContainerStyle={{ paddingHorizontal: spacing.xl, paddingVertical: spacing.xl }}
        data={PRODUCTS}
        numColumns={2}
        columnWrapperStyle={{ justifyContent: 'space-between', marginBottom: spacing.lg }}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ProductCard name={item.name} price={`₹${item.price}`} onAdd={() => addToCart(item)} />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.backgroundCream }
});





