export type HomeBanner = {
  id: string;
  imageUrl: string;
  headline?: string;
  cta?: string;
};

export type FeaturedOffer = {
  id: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  tag?: string;
  productIds?: string[];
};

export type SpotlightCollection = {
  id: string;
  title: string;
  description?: string;
  productIds: string[];
};

export type HomeQuickLink = {
  id: string;
  title: string;
  subtitle?: string;
  background: string;
  textColor?: string;
  targetCategory?: string;
  targetTab?: 'Explore';
};

export type HomeCategoryShortcut = {
  id: string;
  label: string;
  icon: string;
  targetCategory?: string;
  targetTab?: 'Explore';
};

export type HomePerk = {
  id: string;
  title: string;
  subtitle?: string;
};

export type HomeCuratedSection = {
  id: string;
  title: string;
  subtitle?: string;
  ctaLabel?: string;
  productIds: string[];
};

export const HOME_BANNERS: HomeBanner[] = [
  {
    id: 'banner_fresh',
    imageUrl: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=1200&q=80',
    headline: 'Farm Fresh Vegetables',
    cta: 'Order before 10 AM for same-day delivery'
  },
  {
    id: 'banner_festive',
    imageUrl: 'https://images.unsplash.com/photo-1479393237799-e5d7893f45d8?auto=format&fit=crop&w=1200&q=80',
    headline: 'Festive Offers Are Here',
    cta: 'Flat 25% off on sweets & dry fruits'
  },
  {
    id: 'banner_breakfast',
    imageUrl: 'https://images.unsplash.com/photo-1484980972926-edee96e0960d?auto=format&fit=crop&w=1200&q=80',
    headline: 'Breakfast Essentials',
    cta: 'Curated combos for busy mornings'
  }
];

export const FEATURED_OFFERS: FeaturedOffer[] = [
  {
    id: 'offer_flash_sale',
    title: 'Flash Sale • 2 Hours Left',
    subtitle: 'Snacks & Beverages at never before prices',
    imageUrl: 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?auto=format&fit=crop&w=800&q=80',
    tag: 'Up to 40% Off',
    productIds: ['beverage_cocacola_1_25l', 'beverage_sprite_1_25l', 'biscuit_goodday_cashew_600g']
  },
  {
    id: 'offer_dairy_combo',
    title: 'Daily Dairy Combos',
    subtitle: 'Milk, paneer & butter bundles starting ₹199',
    imageUrl: 'https://images.unsplash.com/photo-1583947581924-860bda6a26ab?auto=format&fit=crop&w=800&q=80',
    tag: 'Bestseller',
    productIds: ['dairy_milk', 'dairy_paneer', 'dairy_butter']
  },
  {
    id: 'offer_breakfast',
    title: 'Breakfast Starter Packs',
    subtitle: 'Cereals, spreads & beverages for the week',
    imageUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
    tag: 'Trending',
    productIds: ['staple_suji_1kg', 'staple_sugar_1kg', 'dairy_butter']
  }
];

export const MOST_POPULAR: SpotlightCollection = {
  id: 'popular_top',
  title: 'Most Popular Near You',
  description: 'What Maha Mart shoppers are buying the most this week',
  productIds: [
    'veg_tomato',
    'fruit_apple',
    'staple_wheat_5kg',
    'oil_sunflower_1l',
    'dairy_curd',
    'biscuit_parleg_800g'
  ]
};

export const DEALS_OF_DAY: SpotlightCollection = {
  id: 'deals_day',
  title: 'Deals of the Day',
  description: 'Limited time offers curated for you',
  productIds: [
    'rice_basmati_5kg',
    'oil_groundnut_1l',
    'choco_silk_60g',
    'beverage_pepsi_1_25l'
  ]
};

export const HOME_QUICK_LINKS: HomeQuickLink[] = [
  {
    id: 'quick_50',
    title: '50% OFF',
    subtitle: 'Zone',
    background: '#FDE7EA',
    textColor: '#C2175B',
    targetTab: 'Explore'
  },
  {
    id: 'quick_super_mall',
    title: 'Super',
    subtitle: 'Mall',
    background: '#EDE7FE',
    textColor: '#4B2CB7',
    targetTab: 'Explore'
  },
  {
    id: 'quick_cafe',
    title: 'Cafe',
    subtitle: 'Snacks & Beverages',
    background: '#FFF4DE',
    textColor: '#C96C00',
    targetCategory: 'Beverages'
  }
];

export const HOME_CATEGORY_SHORTCUTS: HomeCategoryShortcut[] = [
  { id: 'cat_all', label: 'All', icon: 'apps', targetTab: 'Explore' },
  { id: 'cat_fresh', label: 'Fresh', icon: 'food-apple', targetCategory: 'Vegetables' },
  { id: 'cat_fruits', label: 'Fruits', icon: 'food-grape', targetCategory: 'Fruits' },
  { id: 'cat_dairy', label: 'Dairy', icon: 'cow', targetCategory: 'Dairy' },
  { id: 'cat_rice', label: 'Rice', icon: 'rice', targetCategory: 'Rice' },
  { id: 'cat_bev', label: 'Drinks', icon: 'cup-water', targetCategory: 'Beverages' },
  { id: 'cat_snacks', label: 'Snacks', icon: 'food-croissant', targetCategory: 'Biscuits' },
  { id: 'cat_spices', label: 'Spices', icon: 'fire', targetCategory: 'Spices' }
];

export const HOME_PERKS: HomePerk[] = [
  { id: 'perk_delivery', title: '₹0 Delivery Fee', subtitle: 'on orders above ₹299' },
  { id: 'perk_speed', title: '8-minute Delivery', subtitle: 'on selected slots' },
  { id: 'perk_prices', title: 'Lowest Prices', subtitle: 'Daily price drops' }
];

export const HOME_CURATED_SECTIONS: HomeCuratedSection[] = [
  {
    id: 'curated_kitchen',
    title: 'Grand Kitchen Sale',
    subtitle: 'Cookware, storage & more',
    ctaLabel: 'Shop kitchen',
    productIds: ['staple_wheat_5kg', 'staple_suji_1kg', 'staple_salt_1kg', 'staple_sugar_1kg']
  },
  {
    id: 'curated_winter',
    title: 'Winter Essentials',
    subtitle: 'Stay warm & cozy',
    ctaLabel: 'View winter store',
    productIds: ['veg_carrot', 'veg_spinach', 'beverage_mountain_dew_1_25l', 'choco_silk_60g']
  },
  {
    id: 'curated_clean',
    title: 'Home Needs',
    subtitle: 'Keep your home sparkling',
    ctaLabel: 'Shop home needs',
    productIds: ['oil_olive_refined_1l', 'staple_black_salt_1kg', 'spice_chilli_powder_500g', 'spice_coriander_powder_500g']
  }
];


