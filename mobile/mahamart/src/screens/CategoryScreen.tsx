import React, { useEffect, useMemo, useState } from 'react';
import { View, FlatList, StyleSheet, Text, Dimensions } from 'react-native';
import { spacing, colors } from '../theme';
import { fetchProducts } from '../api/products';
import ProductCard from '../components/ProductCard';
import { useAppState } from '../store/AppState';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

type Props = NativeStackScreenProps<any>;

export default function CategoryScreen({ route, navigation }: Props) {
  const { category } = route.params as { category: string };
  const [products, setProducts] = useState<any[]>([]);
  const { isAuthenticated, enqueueAddToCart, addToCart, cart, updateQty } = useAppState();
  const tabNavigation = navigation.getParent?.();
  const rootNavigation = tabNavigation?.getParent?.();
  const COLUMNS = 2;
  const gap = spacing.sm;
  const horizontalPadding = spacing.sm * 2;
  const screenWidth = Dimensions.get('window').width;
  const cardWidth = (screenWidth - horizontalPadding - gap * (COLUMNS - 1)) / COLUMNS;
  const imageHeight = Math.round(cardWidth * 0.75);

  useEffect(() => {
    navigation.setOptions({ title: category });
  }, [category, navigation]);

  useEffect(() => {
    (async () => {
      const data = await fetchProducts();
      setProducts(data);
    })();
  }, []);

  const filtered = useMemo(() => (
    category === 'All' ? products : products.filter(p => p.category === category)
  ), [products, category]);

  return (
    <View style={styles.container}>
      {filtered.length === 0 ? (
        <Text style={styles.empty}>No products found.</Text>
      ) : (
        <FlatList
          key={COLUMNS}
          contentContainerStyle={{ paddingHorizontal: spacing.sm, paddingVertical: spacing.sm }}
          data={filtered}
          numColumns={COLUMNS}
          keyExtractor={(item) => item.id}
          renderItem={({ item, index }) => {
            const quantity = cart.find(ci => ci.product.id === item.id)?.quantity ?? 0;
            const handleAdd = () => {
              if (!isAuthenticated) {
                enqueueAddToCart(item);
                rootNavigation?.navigate('Login');
              } else {
                addToCart(item);
              }
            };
            const containerStyle = {
              marginRight: (index + 1) % COLUMNS === 0 ? 0 : gap,
              marginBottom: gap
            } as any;
            return (
              <ProductCard
                name={item.name}
                price={`₹${item.price}`}
                imageUrl={item.imageUrl}
                quantity={quantity}
                onAdd={handleAdd}
                onIncrease={() => updateQty(item.id, quantity + 1)}
                onDecrease={() => updateQty(item.id, quantity - 1)}
                onPress={() => {
                  if (!isAuthenticated) {
                    rootNavigation?.navigate('Login');
                  } else {
                    navigation.navigate('ProductDetails', { product: item });
                  }
                }}
                cardWidth={cardWidth}
                imageHeight={imageHeight}
                containerStyle={containerStyle}
              />
            );
          }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.backgroundCream },
  empty: { textAlign: 'center', color: colors.textMuted, marginTop: spacing.xl }
});


