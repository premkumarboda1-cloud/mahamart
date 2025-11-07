import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, StyleSheet, FlatList, Dimensions } from 'react-native';
import { colors, spacing } from '../../src/theme';
import Header from '../components/Header';
import CategoryChip from '../components/CategoryChip';
import ProductCard from '../components/ProductCard';
import { useAppState } from '../store/AppState';
import { fetchProducts } from '../api/products';
import { useNavigation } from '@react-navigation/native';

const DEFAULT_CATEGORY = 'All';

export default function HomeScreen() {
  const navigation = useNavigation<any>();
  const [products, setProducts] = useState<any[]>([]);
  const { addToCart, isAuthenticated, enqueueAddToCart, cart, updateQty } = useAppState();
  const COLUMNS = 2;
  const gap = spacing.sm;
  const horizontalPadding = spacing.sm * 2;
  const screenWidth = Dimensions.get('window').width;
  const cardWidth = (screenWidth - horizontalPadding - gap * (COLUMNS - 1)) / COLUMNS;
  const imageHeight = Math.round(cardWidth * 0.75);

  useEffect(() => {
    (async () => {
      const data = await fetchProducts();
      setProducts(data);
    })();
  }, []);

  const categories = useMemo(() => [
    DEFAULT_CATEGORY,
    ...Array.from(new Set(products.map(p => (p.category || 'Others'))))
  ], [products]);

  return (
    <View style={styles.container}>
      <FlatList
        key={COLUMNS}
        data={products}
        keyExtractor={item => item.id}
        numColumns={COLUMNS}
        contentContainerStyle={{ paddingHorizontal: spacing.sm, paddingBottom: spacing.xl }}
        ListHeaderComponent={(
          <View>
            <Header logoSource={require('../../assets/mahamartlogo.jpg')} />
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Shop by Category</Text>
              <View style={{ flexDirection: 'row', paddingHorizontal: spacing.xl, flexWrap: 'wrap' }}>
                {categories.map(cat => (
                  <CategoryChip key={cat} label={cat} selected={false} onPress={() => navigation.navigate('Category', { category: cat })} />
                ))}
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>All Products</Text>
            </View>
          </View>
        )}
        renderItem={({ item, index }) => {
          const quantity = cart.find(ci => ci.product.id === item.id)?.quantity ?? 0;
          const handleAdd = () => {
            if (!isAuthenticated) {
              enqueueAddToCart(item);
              navigation.navigate('Login');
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
              onPress={() => { isAuthenticated ? navigation.navigate('ProductDetails', { product: item }) : navigation.navigate('Login'); }}
              cardWidth={cardWidth}
              imageHeight={imageHeight}
              containerStyle={containerStyle}
            />
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: colors.backgroundCream },
  section: { marginTop: spacing.xl },
  sectionTitle: {
    marginBottom: spacing.md,
    marginHorizontal: spacing.xl,
    color: colors.earthBrown,
    fontWeight: '800',
    fontSize: 18
  }
});


