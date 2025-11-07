import { Product } from '../store/AppState';
import { PRODUCTS as FALLBACK } from '../data/products';

// Replace API_URL with your backend endpoint when available
const API_URL = 'https://raw.githubusercontent.com/public-apis-r2/sample-data/main/mahamart-products.json';

export async function fetchProducts(): Promise<Product[]> {
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error('Bad response');
    const data = await res.json();
    // Expecting array of { id, name, price, category, imageUrl }
    return data as Product[];
  } catch {
    // Map fallback to ensure imageUrl exists
    return FALLBACK.map(p => ({
      ...p,
      imageUrl: p.imageUrl || `https://source.unsplash.com/600x400/?${encodeURIComponent(p.name)}`
    }));
  }
}


