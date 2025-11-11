import { Product } from '../store/AppState';
import { PRODUCT_CATEGORY_IMAGES } from './productImages';

type BaseProduct = Omit<Product, 'image' | 'imageUrl'>;

const BASE_PRODUCTS: BaseProduct[] = [
  // Cooking Oils
  { id: 'oil_sunflower_1l', name: 'Sunflower Oil (1L)', price: 175, category: 'Oils' },
  { id: 'oil_rice_bran_1l', name: 'Rice Bran Oil (1L)', price: 185, category: 'Oils' },
  { id: 'oil_groundnut_1l', name: 'Groundnut Oil (1L)', price: 225, category: 'Oils' },
  { id: 'oil_mustard_1l', name: 'Mustard Oil (1L)', price: 199, category: 'Oils' },
  { id: 'oil_olive_refined_1l', name: 'Olive Oil Refined (1L)', price: 649, category: 'Oils' },
  { id: 'oil_coconut_1l', name: 'Coconut Oil (1L)', price: 255, category: 'Oils' },
  { id: 'ghee_cow_1l', name: 'Cow Ghee (1L)', price: 699, category: 'Oils' },

  // Vegetables
  { id: 'veg_tomato', name: 'Tomato (1kg)', price: 79, category: 'Vegetables' },
  { id: 'veg_onion', name: 'Onion (1kg)', price: 55, category: 'Vegetables' },
  { id: 'veg_potato', name: 'Potato (1kg)', price: 42, category: 'Vegetables' },
  { id: 'veg_carrot', name: 'Carrot (1kg)', price: 68, category: 'Vegetables' },
  { id: 'veg_cucumber', name: 'Cucumber (500g)', price: 35, category: 'Vegetables' },
  { id: 'veg_spinach', name: 'Spinach (1 bunch)', price: 30, category: 'Vegetables' },
  { id: 'veg_cauliflower', name: 'Cauliflower (1 pc)', price: 59, category: 'Vegetables' },
  { id: 'veg_capsicum', name: 'Capsicum (500g)', price: 75, category: 'Vegetables' },

  // Fruits
  { id: 'fruit_banana', name: 'Banana (6 pcs)', price: 45, category: 'Fruits' },
  { id: 'fruit_apple', name: 'Apple (1kg)', price: 159, category: 'Fruits' },
  { id: 'fruit_mango', name: 'Mango (1kg)', price: 199, category: 'Fruits' },
  { id: 'fruit_orange', name: 'Orange (1kg)', price: 120, category: 'Fruits' },
  { id: 'fruit_grapes', name: 'Grapes (500g)', price: 95, category: 'Fruits' },
  { id: 'fruit_pomegranate', name: 'Pomegranate (1 pc)', price: 65, category: 'Fruits' },

  // Dairy
  { id: 'dairy_milk', name: 'Cow Milk (1L)', price: 62, category: 'Dairy' },
  { id: 'dairy_toned_milk', name: 'Toned Milk (1L)', price: 58, category: 'Dairy' },
  { id: 'dairy_curd', name: 'Curd (500g)', price: 45, category: 'Dairy' },
  { id: 'dairy_paneer', name: 'Paneer (200g)', price: 85, category: 'Dairy' },
  { id: 'dairy_butter', name: 'Butter (500g)', price: 275, category: 'Dairy' },

  // Rice & Staples
  { id: 'rice_sona_masoori_5kg', name: 'Sona Masoori Rice (5kg)', price: 399, category: 'Rice' },
  { id: 'rice_basmati_5kg', name: 'Basmati Rice (5kg)', price: 749, category: 'Rice' },
  { id: 'rice_kolam_5kg', name: 'Kolam Rice (5kg)', price: 569, category: 'Rice' },
  { id: 'rice_brown_5kg', name: 'Brown Rice (5kg)', price: 599, category: 'Rice' },
  { id: 'rice_idli_5kg', name: 'Idli Rice (5kg)', price: 459, category: 'Rice' },
  { id: 'staple_wheat_5kg', name: 'Whole Wheat Atta (5kg)', price: 349, category: 'Staples' },
  { id: 'staple_maida_1kg', name: 'Refined Flour Maida (1kg)', price: 55, category: 'Staples' },
  { id: 'staple_suji_1kg', name: 'Rava / Sooji (1kg)', price: 65, category: 'Staples' },
  { id: 'staple_sugar_1kg', name: 'Sugar (1kg)', price: 52, category: 'Staples' },
  { id: 'staple_salt_1kg', name: 'Iodized Salt (1kg)', price: 22, category: 'Staples' },

  // Biscuits
  { id: 'biscuit_parleg_800g', name: 'Parle-G Biscuits (800g)', price: 85, category: 'Biscuits' },
  { id: 'biscuit_goodday_cashew_600g', name: 'Good Day Cashew (600g)', price: 120, category: 'Biscuits' },
  { id: 'biscuit_bourbon_500g', name: 'Bourbon Cream (500g)', price: 95, category: 'Biscuits' },
  { id: 'biscuit_oreo_120g', name: 'Oreo (120g)', price: 30, category: 'Biscuits' },
  { id: 'biscuit_marie_600g', name: 'Marie Gold (600g)', price: 70, category: 'Biscuits' },

  // Beverages / Cool Drinks
  { id: 'beverage_cocacola_1_25l', name: 'Coca-Cola (1.25L)', price: 75, category: 'Beverages' },
  { id: 'beverage_pepsi_1_25l', name: 'Pepsi (1.25L)', price: 70, category: 'Beverages' },
  { id: 'beverage_sprite_1_25l', name: 'Sprite (1.25L)', price: 70, category: 'Beverages' },
  { id: 'beverage_fanta_1_25l', name: 'Fanta (1.25L)', price: 70, category: 'Beverages' },
  { id: 'beverage_mountain_dew_1_25l', name: 'Mountain Dew (1.25L)', price: 70, category: 'Beverages' },

  // Chocolates
  { id: 'choco_dairymilk_52g', name: 'Cadbury Dairy Milk (52g)', price: 40, category: 'Chocolates' },
  { id: 'choco_kitkat_4f_35g', name: 'KitKat 4 Finger (35g)', price: 30, category: 'Chocolates' },
  { id: 'choco_perk_32g', name: 'Perk (32g)', price: 10, category: 'Chocolates' },
  { id: 'choco_5star_45g', name: '5 Star (45g)', price: 30, category: 'Chocolates' },
  { id: 'choco_silk_60g', name: 'Dairy Milk Silk (60g)', price: 80, category: 'Chocolates' },

  // Spices & Masalas
  { id: 'spice_chilli_powder_500g', name: 'Chilli Powder (500g)', price: 180, category: 'Spices' },
  { id: 'spice_turmeric_powder_500g', name: 'Turmeric Powder (500g)', price: 120, category: 'Spices' },
  { id: 'spice_coriander_powder_500g', name: 'Coriander Powder (500g)', price: 140, category: 'Spices' },
  { id: 'spice_garam_masala_100g', name: 'Garam Masala (100g)', price: 85, category: 'Spices' },
  { id: 'spice_cumin_seeds_200g', name: 'Cumin Seeds (200g)', price: 95, category: 'Spices' },
  { id: 'spice_mustard_seeds_200g', name: 'Mustard Seeds (200g)', price: 60, category: 'Spices' },

  // Additional Staples
  { id: 'staple_black_salt_1kg', name: 'Black Salt (1kg)', price: 65, category: 'Staples' },
  { id: 'staple_rock_salt_1kg', name: 'Rock Salt (1kg)', price: 75, category: 'Staples' }
];

export const PRODUCTS: Product[] = BASE_PRODUCTS.map((product) => ({
  ...product,
  imageUrl: PRODUCT_CATEGORY_IMAGES[product.category ?? 'default'] ?? PRODUCT_CATEGORY_IMAGES.default
}));
