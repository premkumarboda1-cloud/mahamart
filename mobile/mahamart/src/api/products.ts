import { Product } from '../store/AppState';
import { PRODUCTS as FALLBACK } from '../data/products';
import { apiClient } from './client';
import { supabase } from './supabaseClient';

type ProductResponse = {
  id: string;
  name: string;
  price: number;
  category?: string;
  imageUrl?: string;
};

const PRODUCTS_ENDPOINT = '/products';
const FALLBACK_IMAGE = (name: string) =>
  `https://source.unsplash.com/600x400/?${encodeURIComponent(name)}`;

const mapProduct = (p: ProductResponse): Product => ({
  id: p.id,
  name: p.name,
  price: Number(p.price ?? 0),
  category: p.category,
  imageUrl: p.imageUrl ?? FALLBACK_IMAGE(p.name)
});

export async function fetchProducts(): Promise<Product[]> {
  try {
    const { data: supabaseData, error } = await supabase
      .from<ProductResponse>('products')
      .select('*');
    if (!error && Array.isArray(supabaseData) && supabaseData.length) {
      return supabaseData.map(mapProduct);
    }

    const { data } = await apiClient.get<ProductResponse[]>(PRODUCTS_ENDPOINT);
    if (!Array.isArray(data)) throw new Error('Unexpected response');
    return data.map(mapProduct);
  } catch (error) {
    console.warn('fetchProducts fallback', error);
    return FALLBACK.map((p) => ({
      ...p,
      imageUrl: p.imageUrl ?? FALLBACK_IMAGE(p.name)
    }));
  }
}
