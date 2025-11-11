import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Dimensions,
  ImageBackground,
  Pressable,
  Image
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { colors, spacing, radii, shadows } from '../../src/theme';
import Header from '../components/Header';
import ProductCard from '../components/ProductCard';
import { useAppState } from '../store/AppState';
import { fetchProducts } from '../api/products';
import {
  FEATURED_OFFERS,
  HOME_BANNERS,
  MOST_POPULAR,
  DEALS_OF_DAY,
  HOME_QUICK_LINKS,
  HOME_CATEGORY_SHORTCUTS,
  HOME_PERKS,
  HOME_CURATED_SECTIONS
} from '../data/homeContent';

const DEFAULT_CATEGORY = 'All';

type HomeSection =
  | { id: 'meta'; type: 'meta' }
  | { id: 'quick-links'; type: 'quick-links' }
  | { id: 'category-shortcuts'; type: 'category-shortcuts' }
  | { id: 'perks'; type: 'perks' }
  | { id: 'banners'; type: 'banners' }
  | { id: 'featured'; type: 'featured' }
  | { id: 'popular'; type: 'popular'; products: any[] }
  | { id: 'deals'; type: 'deals'; products: any[] }
  | { id: string; type: 'curated'; title: string; subtitle?: string; ctaLabel?: string; products: any[] };

const QuickLinksRow = React.memo(({ onPress }: { onPress: (id: string, targetCategory?: string, targetTab?: 'Explore') => void }) => (
  <FlatList
    horizontal
    showsHorizontalScrollIndicator={false}
    data={HOME_QUICK_LINKS}
    keyExtractor={(item) => item.id}
    contentContainerStyle={{ paddingHorizontal: spacing.xl, paddingBottom: spacing.md }}
    ItemSeparatorComponent={() => <View style={{ width: spacing.md }} />}
    renderItem={({ item }) => (
      <Pressable
        style={[styles.quickLinkCard, { backgroundColor: item.background }]}
        onPress={() => onPress(item.id, item.targetCategory, item.targetTab)}
      >
        <Text style={[styles.quickLinkTitle, item.textColor ? { color: item.textColor } : null]}>{item.title}</Text>
        {!!item.subtitle && (
          <Text style={[styles.quickLinkSubtitle, item.textColor ? { color: item.textColor } : null]}>
            {item.subtitle}
          </Text>
        )}
      </Pressable>
    )}
  />
));

const CategoryShortcutsRow = React.memo((
  {
    activeShortcut,
    onPress
  }: {
    activeShortcut: string;
    onPress: (id: string, targetCategory?: string, targetTab?: 'Explore') => void;
  }
) => (
  <FlatList
    horizontal
    showsHorizontalScrollIndicator={false}
    data={HOME_CATEGORY_SHORTCUTS}
    keyExtractor={(item) => item.id}
    contentContainerStyle={{ paddingHorizontal: spacing.xl, paddingBottom: spacing.md }}
    ItemSeparatorComponent={() => <View style={{ width: spacing.sm }} />}
    renderItem={({ item }) => {
      const isActive = item.id === activeShortcut;
      return (
        <Pressable
          onPress={() => onPress(item.id, item.targetCategory, item.targetTab)}
          style={[styles.categoryShortcut, isActive && styles.categoryShortcutActive]}
        >
          <MaterialCommunityIcons
            name={item.icon as any}
            size={22}
            color={isActive ? colors.leafGreen : colors.deepForest}
          />
          <Text style={[styles.categoryShortcutLabel, isActive && styles.categoryShortcutLabelActive]}>
            {item.label}
          </Text>
        </Pressable>
      );
    }}
  />
));

const PerksRow = React.memo(() => (
  <View style={styles.perksRow}>
    {HOME_PERKS.map((perk) => (
      <View key={perk.id} style={styles.perkCard}>
        <Text style={styles.perkTitle}>{perk.title}</Text>
        {!!perk.subtitle && <Text style={styles.perkSubtitle}>{perk.subtitle}</Text>}
      </View>
    ))}
  </View>
));

const BannerCarousel = React.memo(() => (
  <View style={styles.bannerSection}>
    <FlatList
      horizontal
      showsHorizontalScrollIndicator={false}
      data={HOME_BANNERS}
      keyExtractor={(item) => item.id}
      pagingEnabled
      snapToAlignment="center"
      decelerationRate="fast"
      contentContainerStyle={{ paddingHorizontal: spacing.lg }}
      ItemSeparatorComponent={() => <View style={{ width: spacing.md }} />}
      renderItem={({ item }) => (
        <ImageBackground
          source={{ uri: item.imageUrl }}
          style={styles.banner}
          imageStyle={styles.bannerImage}
        >
          <View style={styles.bannerOverlay}>
            {!!item.headline && <Text style={styles.bannerHeadline}>{item.headline}</Text>}
            {!!item.cta && <Text style={styles.bannerCta}>{item.cta}</Text>}
          </View>
        </ImageBackground>
      )}
    />
  </View>
));

const FeaturedOffersCarousel = React.memo(({ onPress }: { onPress: (productIds?: string[]) => void }) => (
  <FlatList
    horizontal
    showsHorizontalScrollIndicator={false}
    data={FEATURED_OFFERS}
    keyExtractor={(item) => item.id}
    contentContainerStyle={{ paddingHorizontal: spacing.xl }}
    ItemSeparatorComponent={() => <View style={{ width: spacing.md }} />}
    renderItem={({ item }) => (
      <Pressable onPress={() => onPress(item.productIds)} style={styles.offerCard}>
        <Image source={{ uri: item.imageUrl }} style={styles.offerImage} resizeMode="cover" />
        <View style={styles.offerContent}>
          {!!item.tag && <Text style={styles.offerTag}>{item.tag}</Text>}
          <Text style={styles.offerTitle}>{item.title}</Text>
          <Text style={styles.offerSubtitle}>{item.subtitle}</Text>
        </View>
      </Pressable>
    )}
  />
));

const ProductCarousel = React.memo((
  {
    products,
    cardWidth,
    imageHeight,
    getQuantity,
    onAdd,
    onIncrease,
    onDecrease,
    onPressProduct
  }: {
    products: any[];
    cardWidth: number;
    imageHeight: number;
    getQuantity: (productId: string) => number;
    onAdd: (product: any) => void;
    onIncrease: (product: any) => void;
    onDecrease: (product: any) => void;
    onPressProduct: (product: any) => void;
  }
) => (
  <FlatList
    horizontal
    showsHorizontalScrollIndicator={false}
    data={products}
    keyExtractor={(item) => item.id}
    contentContainerStyle={{ paddingHorizontal: spacing.xl }}
    ItemSeparatorComponent={() => <View style={{ width: spacing.md }} />}
    renderItem={({ item }) => {
      const quantity = getQuantity(item.id);
      return (
        <ProductCard
          name={item.name}
          price={`₹${item.price}`}
          imageUrl={item.imageUrl}
          quantity={quantity}
          onAdd={() => onAdd(item)}
          onIncrease={() => onIncrease(item)}
          onDecrease={() => onDecrease(item)}
          onPress={() => onPressProduct(item)}
          cardWidth={cardWidth}
          imageHeight={imageHeight}
        />
      );
    }}
  />
));

export default function HomeScreen() {
  const navigation = useNavigation<any>();
  const tabNavigation = navigation.getParent?.();
  const rootNavigation = tabNavigation?.getParent?.();
  const [products, setProducts] = useState<any[]>([]);
  const [activeShortcut, setActiveShortcut] = useState<string>(HOME_CATEGORY_SHORTCUTS[0]?.id ?? 'cat_all');
  const { addToCart, isAuthenticated, enqueueAddToCart, cart, updateQty } = useAppState();

  useEffect(() => {
    (async () => {
      const data = await fetchProducts();
      setProducts(data);
    })();
  }, []);

  const productMap = useMemo(() => {
    const map = new Map<string, any>();
    products.forEach((p) => map.set(p.id, p));
    return map;
  }, [products]);

  const popularProducts = useMemo(
    () => MOST_POPULAR.productIds.map((id) => productMap.get(id)).filter(Boolean),
    [productMap]
  );

  const dealProducts = useMemo(
    () => DEALS_OF_DAY.productIds.map((id) => productMap.get(id)).filter(Boolean),
    [productMap]
  );

  const curatedSections = useMemo(
    () => HOME_CURATED_SECTIONS
      .map((section) => ({
        ...section,
        products: section.productIds.map((id) => productMap.get(id)).filter(Boolean)
      }))
      .filter((section) => section.products.length),
    [productMap]
  );

  const sections = useMemo<HomeSection[]>(() => {
    const result: HomeSection[] = [
      { id: 'meta', type: 'meta' },
      { id: 'quick-links', type: 'quick-links' },
      { id: 'category-shortcuts', type: 'category-shortcuts' }
    ];

    if (HOME_PERKS.length) result.push({ id: 'perks', type: 'perks' });
    result.push({ id: 'banners', type: 'banners' });
    result.push({ id: 'featured', type: 'featured' });
    if (popularProducts.length) result.push({ id: 'popular', type: 'popular', products: popularProducts });
    if (dealProducts.length) result.push({ id: 'deals', type: 'deals', products: dealProducts });
    curatedSections.forEach((section) => {
      result.push({
        id: section.id,
        type: 'curated',
        title: section.title,
        subtitle: section.subtitle,
        ctaLabel: section.ctaLabel,
        products: section.products
      });
    });
    return result;
  }, [popularProducts, dealProducts, curatedSections]);

  const handleShortcutPress = useCallback((shortcutId: string, targetCategory?: string, targetTab?: 'Explore') => {
    if (HOME_CATEGORY_SHORTCUTS.some((shortcut) => shortcut.id === shortcutId)) {
      setActiveShortcut(shortcutId);
    } else {
      setActiveShortcut('cat_all');
    }
    if (targetTab === 'Explore') {
      tabNavigation?.navigate?.('Explore' as never);
      return;
    }
    if (targetCategory) {
      navigation.navigate('Category', { category: targetCategory });
    }
  }, [navigation, tabNavigation]);

  const getQuantity = useCallback((productId: string) => {
    const found = cart.find((ci) => ci.product.id === productId);
    return found?.quantity ?? 0;
  }, [cart]);

  const handleAddProduct = useCallback((product: any) => {
    if (!isAuthenticated) {
      enqueueAddToCart(product);
      rootNavigation?.navigate('Login');
    } else {
      addToCart(product);
    }
  }, [isAuthenticated, enqueueAddToCart, addToCart, rootNavigation]);

  const handleIncreaseProduct = useCallback((product: any) => {
    const current = getQuantity(product.id);
    updateQty(product.id, current + 1);
  }, [getQuantity, updateQty]);

  const handleDecreaseProduct = useCallback((product: any) => {
    const current = getQuantity(product.id);
    updateQty(product.id, Math.max(0, current - 1));
  }, [getQuantity, updateQty]);

  const handleProductPress = useCallback((product: any) => {
    navigation.navigate('ProductDetails', { product });
  }, [navigation]);

  const openProductById = useCallback((id?: string) => {
    if (!id) return;
    const product = productMap.get(id);
    if (!product) return;
    navigation.navigate('ProductDetails', { product });
  }, [navigation, productMap]);

  const handleOfferPress = useCallback((productIds?: string[]) => {
    if (!productIds?.length) return;
    openProductById(productIds[0]);
  }, [openProductById]);

  const renderSection = useCallback(({ item }: { item: HomeSection }) => {
    switch (item.type) {
      case 'meta':
        return (
          <View style={styles.metaRow}>
            <View>
              <Text style={styles.metaEta}>⚡ 8 minutes</Text>
              <Text style={styles.metaLocation}>Other · SBH Officers Colony, Ayyappa Society</Text>
            </View>
            <Pressable onPress={() => rootNavigation?.navigate?.('Profile' as never)}>
              <MaterialCommunityIcons name="account-circle-outline" size={28} color={colors.deepForest} />
            </Pressable>
          </View>
        );
      case 'quick-links':
        return <QuickLinksRow onPress={handleShortcutPress} />;
      case 'category-shortcuts':
        return <CategoryShortcutsRow activeShortcut={activeShortcut} onPress={handleShortcutPress} />;
      case 'perks':
        return <PerksRow />;
      case 'banners':
        return <BannerCarousel />;
      case 'featured':
        return (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Featured Offers</Text>
              <Pressable onPress={() => navigation.navigate('Category', { category: DEFAULT_CATEGORY })}>
                <Text style={styles.sectionLink}>View all</Text>
              </Pressable>
            </View>
            <FeaturedOffersCarousel onPress={handleOfferPress} />
          </View>
        );
      case 'popular':
        return (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>{MOST_POPULAR.title}</Text>
              {!!MOST_POPULAR.description && <Text style={styles.sectionDescription}>{MOST_POPULAR.description}</Text>}
            </View>
            <ProductCarousel
              products={item.products}
              cardWidth={200}
              imageHeight={120}
              getQuantity={getQuantity}
              onAdd={handleAddProduct}
              onIncrease={handleIncreaseProduct}
              onDecrease={handleDecreaseProduct}
              onPressProduct={handleProductPress}
            />
          </View>
        );
      case 'deals':
        return (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>{DEALS_OF_DAY.title}</Text>
              {!!DEALS_OF_DAY.description && <Text style={styles.sectionDescription}>{DEALS_OF_DAY.description}</Text>}
            </View>
            <ProductCarousel
              products={item.products}
              cardWidth={180}
              imageHeight={110}
              getQuantity={getQuantity}
              onAdd={handleAddProduct}
              onIncrease={handleIncreaseProduct}
              onDecrease={handleDecreaseProduct}
              onPressProduct={handleProductPress}
            />
          </View>
        );
      case 'curated':
        return (
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <View>
                <Text style={styles.sectionTitle}>{item.title}</Text>
                {!!item.subtitle && <Text style={styles.sectionDescription}>{item.subtitle}</Text>}
              </View>
              {!!item.ctaLabel && (
                <Pressable onPress={() => tabNavigation?.navigate?.('Explore' as never)}>
                  <Text style={styles.sectionLink}>{item.ctaLabel}</Text>
                </Pressable>
              )}
            </View>
            <ProductCarousel
              products={item.products}
              cardWidth={180}
              imageHeight={110}
              getQuantity={getQuantity}
              onAdd={handleAddProduct}
              onIncrease={handleIncreaseProduct}
              onDecrease={handleDecreaseProduct}
              onPressProduct={handleProductPress}
            />
          </View>
        );
      default:
        return null;
    }
  }, [
    activeShortcut,
    handleAddProduct,
    handleDecreaseProduct,
    handleIncreaseProduct,
    handleOfferPress,
    handleProductPress,
    handleShortcutPress,
    getQuantity,
    navigation,
    tabNavigation,
    rootNavigation
  ]);

  return (
    <SafeAreaView style={styles.safe}>
      <Header logoSource={require('../../assets/mahamartlogo.jpg')} />
      <FlatList
        data={sections}
        keyExtractor={(item) => item.id}
        renderItem={renderSection}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: spacing.xl }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.backgroundCream },
  container: { backgroundColor: colors.backgroundCream },
  metaRow: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  metaEta: { fontWeight: '800', color: colors.deepForest, fontSize: 16 },
  metaLocation: { color: colors.textMuted, marginTop: 2 },
  quickLinkTitle: {
    fontWeight: '800',
    fontSize: 18
  },
  quickLinkSubtitle: {
    marginTop: 2,
    fontWeight: '600',
    fontSize: 12
  },
  quickLinkCard: {
    borderRadius: radii.lg,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    justifyContent: 'center',
    minWidth: 120
  },
  categoryShortcut: {
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radii.lg,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: colors.divider,
    alignItems: 'center'
  },
  categoryShortcutActive: {
    borderColor: colors.leafGreen,
    backgroundColor: '#ECF6ED'
  },
  categoryShortcutLabel: {
    marginTop: 4,
    fontSize: 12,
    color: colors.deepForest,
    fontWeight: '600'
  },
  categoryShortcutLabelActive: {
    color: colors.leafGreen
  },
  perksRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.xl,
    gap: spacing.sm,
    marginBottom: spacing.lg
  },
  perkCard: {
    flexGrow: 1,
    minWidth: 110,
    backgroundColor: '#fff',
    borderRadius: radii.md,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderWidth: 1,
    borderColor: colors.divider
  },
  perkTitle: {
    fontWeight: '700',
    color: colors.deepForest,
    fontSize: 13
  },
  perkSubtitle: {
    color: colors.textMuted,
    fontSize: 11,
    marginTop: 4
  },
  bannerSection: { marginTop: spacing.xl },
  banner: {
    width: Dimensions.get('window').width - spacing.xl * 2,
    height: 160,
    borderRadius: radii.lg,
    overflow: 'hidden',
    ...shadows.card
  },
  bannerImage: {
    borderRadius: radii.lg
  },
  bannerOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.35)',
    padding: spacing.lg,
    justifyContent: 'flex-end'
  },
  bannerHeadline: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '800',
    marginBottom: spacing.xs
  },
  bannerCta: {
    color: '#fff',
    fontWeight: '600'
  },
  section: { marginTop: spacing.xl },
  sectionHeader: {
    marginHorizontal: spacing.xl,
    marginBottom: spacing.sm,
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between'
  },
  sectionTitle: {
    color: colors.earthBrown,
    fontWeight: '800',
    fontSize: 18
  },
  sectionLink: {
    color: colors.leafGreen,
    fontWeight: '700'
  },
  sectionDescription: {
    color: colors.textMuted,
    fontSize: 13,
    marginTop: 4
  },
  offerCard: {
    width: 260,
    backgroundColor: '#fff',
    borderRadius: radii.lg,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.divider,
    ...shadows.card
  },
  offerImage: {
    width: '100%',
    height: 130
  },
  offerContent: {
    padding: spacing.md
  },
  offerTag: {
    alignSelf: 'flex-start',
    backgroundColor: colors.chipBg,
    color: colors.earthBrown,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radii.sm,
    fontSize: 12,
    fontWeight: '700',
    marginBottom: spacing.xs
  },
  offerTitle: {
    color: colors.deepForest,
    fontWeight: '800',
    fontSize: 16
  },
  offerSubtitle: {
    color: colors.textMuted,
    marginTop: spacing.xs,
    fontSize: 13
  }
});