import React, { useEffect, useMemo, useState } from 'react';
import { View, FlatList, StyleSheet, Dimensions, Text, TextInput, Pressable, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { spacing, colors, radii } from '../theme';
import ProductCard from '../components/ProductCard';
import { useAppState } from '../store/AppState';
import { fetchProducts } from '../api/products';
import { MOST_POPULAR } from '../data/homeContent';
import { SafeAreaView } from 'react-native-safe-area-context';

const DEFAULT_CATEGORY = 'All';

const CATEGORY_ICONS: Record<string, string> = {
  [DEFAULT_CATEGORY]: 'view-grid',
  Oils: 'oil',
  Vegetables: 'food-apple-outline',
  Fruits: 'fruit-cherries',
  Dairy: 'cow',
  Rice: 'rice',
  Staples: 'bread-slice',
  Biscuits: 'cookie-outline',
  Beverages: 'cup-water',
  Chocolates: 'candy-outline',
  Spices: 'chili-mild',
  Others: 'dots-grid'
};

const CATEGORY_LABELS: Record<string, string> = {
  [DEFAULT_CATEGORY]: 'All',
  Oils: 'Cooking Oil & Ghee',
  Vegetables: 'Fresh Fruits & Vegetables',
  Fruits: 'Fresh Fruits & Vegetables',
  Dairy: 'Dairy & Eggs',
  Rice: 'Grains & Pulses',
  Staples: 'Bakery & Snacks',
  Biscuits: 'Bakery & Snacks',
  Beverages: 'Beverages',
  Chocolates: 'Chocolates',
  Spices: 'Spices & Condiments',
  Others: 'More Categories'
};

export default function ProductsScreen() {
  const navigation = useNavigation<any>();
  const tabNavigation = navigation.getParent?.();
  const rootNavigation = tabNavigation?.getParent?.();
  const [products, setProducts] = useState<any[]>([]);
  const [activeCategory, setActiveCategory] = useState(DEFAULT_CATEGORY);
  const [showCategories, setShowCategories] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<string | null>(null);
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

  const categories = useMemo(
    () => [
      DEFAULT_CATEGORY,
      ...Array.from(new Set(products.map((p) => p.category || 'Others')))
    ],
    [products]
  );

  const popularIds = useMemo(() => new Set(MOST_POPULAR.productIds), []);

  const filtered = useMemo(() => {
    let list = products;
    if (activeCategory !== DEFAULT_CATEGORY) {
      list = activeCategory === 'Others'
        ? list.filter((p) => !p.category)
        : list.filter((p) => p.category === activeCategory);
    }
    if (searchQuery.trim()) {
      const query = searchQuery.trim().toLowerCase();
      list = list.filter((p) => {
        const name = p.name?.toLowerCase() ?? '';
        const category = p.category?.toLowerCase() ?? '';
        return name.includes(query) || category.includes(query);
      });
    }
    if (selectedFilter === 'popular') {
      list = list.filter((p) => popularIds.has(p.id));
    } else if (selectedFilter === 'fresh') {
      list = list.filter((p) => ['Vegetables', 'Fruits'].includes(p.category));
    } else if (selectedFilter === 'under100') {
      list = list.filter((p) => p.price <= 100);
    }
    return list;
  }, [products, activeCategory, searchQuery, selectedFilter, popularIds]);
  const categoryCards = useMemo(
    () => categories.map((cat) => ({
      id: cat,
      label: CATEGORY_LABELS[cat] ?? cat,
      icon: CATEGORY_ICONS[cat] ?? CATEGORY_ICONS['Others']
    })),
    [categories]
  );

  const quickFilters = [
    { id: 'popular', label: 'Popular', icon: 'star-outline' },
    { id: 'fresh', label: 'Fresh', icon: 'leaf-outline' },
    { id: 'under100', label: 'Under ₹100', icon: 'cash' }
  ] as const;

  const onQuickFilterPress = (filterId: typeof quickFilters[number]['id']) => {
    const nextFilter = selectedFilter === filterId ? null : filterId;
    setSelectedFilter(nextFilter);
    if (nextFilter) {
      setActiveCategory(DEFAULT_CATEGORY);
      setSearchQuery('');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
    <View style={styles.container}>
      <FlatList
        key={COLUMNS}
        data={filtered}
        keyExtractor={(item) => item.id}
        numColumns={COLUMNS}
        contentContainerStyle={styles.listContent}
        columnWrapperStyle={{ justifyContent: 'flex-start' }}
        ListHeaderComponent={(
          <View style={styles.header}>
            <View style={styles.brandRow}>
              <Image source={require('../../assets/mahamartlogo.jpg')} style={styles.brandLogo} resizeMode="cover" />
              <View style={{ marginLeft: spacing.md }}>
                <Text style={styles.heroTitle}>Explore Products</Text>
                <View style={styles.locationRow}>
                  <Text style={styles.locationIcon}>📍</Text>
                  <Text style={styles.locationText}>Deliver to Hyderabad, Telangana</Text>
                </View>
              </View>
            </View>

            <View style={styles.searchCard}>
              <View style={styles.searchBar}>
                <MaterialCommunityIcons name="magnify" size={20} color={colors.textMuted} />
                <TextInput
                  placeholder="Search for products, brands, or categories"
                  placeholderTextColor={colors.textMuted}
                  style={styles.searchInput}
                  value={searchQuery}
                  onChangeText={(text) => {
                    setSearchQuery(text);
                    if (selectedFilter) setSelectedFilter(null);
                  }}
                />
                <Pressable style={styles.voiceBtn}>
                  <MaterialCommunityIcons name="microphone-outline" size={18} color={colors.leafGreen} />
                </Pressable>
              </View>
              <View style={styles.quickFilters}>
                {quickFilters.map((filter) => {
                  const isActive = selectedFilter === filter.id;
                  return (
                    <Pressable
                      key={filter.id}
                      style={[styles.quickFilterPill, isActive && styles.quickFilterPillActive]}
                      onPress={() => onQuickFilterPress(filter.id)}
                    >
                      <MaterialCommunityIcons
                        name={filter.icon as any}
                        size={14}
                        color={isActive ? colors.deepForest : colors.leafGreen}
                      />
                      <Text style={[styles.quickFilterText, isActive && styles.quickFilterTextActive]}>
                        {filter.label}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>

            <View style={styles.categoriesCard}>
              <Pressable
                onPress={() => setShowCategories((prev) => !prev)}
                style={styles.categoriesHeader}
              >
                <Text style={styles.filterHeading}>Categories</Text>
                <MaterialCommunityIcons
                  name={showCategories ? 'chevron-up' : 'chevron-down'}
                  size={22}
                  color={colors.textMuted}
                />
              </Pressable>
              {showCategories && (
                <View style={styles.categoryGrid}>
                  {categoryCards.map((item) => {
                    const selected = item.id === activeCategory;
                    return (
                      <Pressable
                        key={item.id}
                        style={[styles.categoryCard, selected && styles.categoryCardActive]}
                        onPress={() => setActiveCategory(item.id)}
                      >
                        <View style={[styles.categoryIconWrap, selected && styles.categoryIconWrapActive]}>
                          <MaterialCommunityIcons
                            name={item.icon as any}
                            size={18}
                            color={selected ? colors.deepForest : colors.earthBrown}
                          />
                        </View>
                        <Text style={[styles.categoryLabel, selected && styles.categoryLabelActive]}>
                          {item.label}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
              )}
            </View>

            <View style={styles.statusRow}>
              <Text style={styles.statusText}>
                {selectedFilter === 'under100'
                  ? 'Under ₹100'
                  : selectedFilter === 'fresh'
                    ? 'Fresh picks'
                    : selectedFilter === 'popular'
                      ? 'Popular favourites'
                      : activeCategory === DEFAULT_CATEGORY
                        ? 'Showing all products'
                        : `Showing ${activeCategory}`}
                {searchQuery.trim() ? ` for "${searchQuery.trim()}"` : ''}
              </Text>
              <Text style={styles.statusHint}>{filtered.length} items</Text>
            </View>
          </View>
        )}
        renderItem={({ item, index }) => {
          const quantity = cart.find((ci) => ci.product.id === item.id)?.quantity ?? 0;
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
            marginBottom: gap,
            marginLeft: (index % COLUMNS === 0) ? spacing.sm : 0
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
              onPress={() => navigation.navigate('ProductDetails', { product: item })}
              cardWidth={cardWidth}
              imageHeight={imageHeight}
              containerStyle={containerStyle}
            />
          );
        }}
        ListEmptyComponent={(
          <Text style={styles.empty}>No products found for this category.</Text>
        )}
      />
    </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: colors.backgroundCream },
  container: { flex: 1 },
  listContent: { paddingHorizontal: spacing.sm, paddingBottom: spacing.xl },
  header: { paddingHorizontal: spacing.xl, paddingTop: spacing.xl },
  brandRow: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  brandLogo: { width: 48, height: 48, borderRadius: 12 },
  heroTitle: { fontSize: 24, fontWeight: '800', color: colors.deepForest },
  locationRow: { flexDirection: 'row', alignItems: 'center', marginTop: spacing.xs },
  locationIcon: { marginRight: 4 },
  locationText: { color: colors.textMuted, fontSize: 13 },
  searchCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.divider,
    marginTop: spacing.lg,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 2
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.backgroundCream,
    borderRadius: 16,
    paddingLeft: spacing.md,
    paddingRight: spacing.sm,
    paddingVertical: spacing.sm,
    gap: spacing.sm
  },
  searchInput: { flex: 1, color: colors.deepForest, fontWeight: '600' },
  voiceBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.divider
  },
  quickFilters: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.sm
  },
  quickFilterPill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ECF6ED',
    borderRadius: radii.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    gap: spacing.xs
  },
  quickFilterText: { color: colors.leafGreen, fontWeight: '600', fontSize: 12 },
  quickFilterPillActive: {
    backgroundColor: '#FFF1D6',
    borderColor: colors.goldenWheat,
    borderWidth: 1
  },
  quickFilterTextActive: {
    color: colors.deepForest
  },
  categoriesCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.divider,
    marginTop: spacing.lg,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 2
  },
  categoriesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  filterHeading: { fontWeight: '700', color: colors.earthBrown, fontSize: 16 },
  collapseIcon: { color: colors.textMuted },
  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: spacing.md,
    gap: spacing.sm
  },
  categoryCard: {
    width: '30%',
    backgroundColor: colors.backgroundCream,
    borderRadius: 16,
    paddingVertical: spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.divider,
    paddingHorizontal: spacing.sm
  },
  categoryCardActive: {
    borderColor: colors.goldenWheat,
    backgroundColor: '#FFF7E6'
  },
  categoryIconWrap: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.divider,
    marginBottom: spacing.xs
  },
  categoryIconWrapActive: {
    borderColor: colors.goldenWheat,
    backgroundColor: '#FFEBC8'
  },
  categoryLabel: { color: colors.deepForest, textAlign: 'center', fontSize: 13, fontWeight: '600' },
  categoryLabelActive: { color: colors.earthBrown },
  statusRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.md,
    marginBottom: spacing.lg
  },
  statusText: { fontWeight: '700', color: colors.deepForest },
  statusHint: { color: colors.textMuted, fontSize: 12 },
  empty: { textAlign: 'center', marginTop: spacing.xl, color: colors.textMuted }
});

