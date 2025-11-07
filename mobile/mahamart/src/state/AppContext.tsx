import React, { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type User = {
  id: string;
  firstName: string;
  lastName: string;
  mobile: string;
};

export type Address = {
  id: string;
  line1: string;
  line2?: string;
  city?: string;
  state?: string;
  pincode?: string;
  latitude?: number;
  longitude?: number;
};

export type Product = {
  id: string;
  name: string;
  price: number;
};

export type CartItem = {
  product: Product;
  qty: number;
};

export type Order = {
  id: string;
  items: CartItem[];
  address: Address;
  total: number;
  createdAt: number;
};

type State = {
  user?: User;
  cart: CartItem[];
  addresses: Address[];
  selectedAddressId?: string;
  orders: Order[];
};

const initialState: State = {
  cart: [],
  addresses: [],
  orders: []
};

type Action =
  | { type: 'SET_USER'; user?: User }
  | { type: 'ADD_TO_CART'; item: CartItem }
  | { type: 'REMOVE_FROM_CART'; productId: string }
  | { type: 'CLEAR_CART' }
  | { type: 'UPSERT_ADDRESS'; address: Address }
  | { type: 'SELECT_ADDRESS'; addressId: string }
  | { type: 'ADD_ORDER'; order: Order }
  | { type: 'HYDRATE'; state: Partial<State> };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.user };
    case 'ADD_TO_CART': {
      const existing = state.cart.find(ci => ci.product.id === action.item.product.id);
      const newCart = existing
        ? state.cart.map(ci => (ci.product.id === action.item.product.id ? { ...ci, qty: ci.qty + action.item.qty } : ci))
        : [...state.cart, action.item];
      return { ...state, cart: newCart };
    }
    case 'REMOVE_FROM_CART':
      return { ...state, cart: state.cart.filter(ci => ci.product.id !== action.productId) };
    case 'CLEAR_CART':
      return { ...state, cart: [] };
    case 'UPSERT_ADDRESS': {
      const exists = state.addresses.some(a => a.id === action.address.id);
      const addresses = exists ? state.addresses.map(a => (a.id === action.address.id ? action.address : a)) : [...state.addresses, action.address];
      return { ...state, addresses };
    }
    case 'SELECT_ADDRESS':
      return { ...state, selectedAddressId: action.addressId };
    case 'ADD_ORDER':
      return { ...state, orders: [action.order, ...state.orders] };
    case 'HYDRATE':
      return { ...state, ...action.state };
    default:
      return state;
  }
}

const STORAGE_KEY = 'mahamart_app_state_v1';

async function loadState(): Promise<Partial<State>> {
  try {
    const json = await AsyncStorage.getItem(STORAGE_KEY);
    return json ? JSON.parse(json) : {};
  } catch {
    return {};
  }
}

async function saveState(state: State) {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
}

type Ctx = State & {
  signIn: (user: User) => Promise<void>;
  signOut: () => Promise<void>;
  addToCart: (product: Product, qty?: number) => void;
  removeFromCart: (productId: string) => void;
  placeOrder: (address: Address) => Promise<Order>;
  upsertAddress: (address: Address) => void;
  selectAddress: (addressId: string) => void;
};

const AppContext = createContext<Ctx | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    loadState().then((s) => dispatch({ type: 'HYDRATE', state: s }));
  }, []);

  useEffect(() => {
    saveState(state);
  }, [state]);

  const value = useMemo<Ctx>(() => ({
    ...state,
    signIn: async (user) => {
      dispatch({ type: 'SET_USER', user });
    },
    signOut: async () => {
      dispatch({ type: 'SET_USER', user: undefined });
      dispatch({ type: 'CLEAR_CART' });
    },
    addToCart: (product, qty = 1) => dispatch({ type: 'ADD_TO_CART', item: { product, qty } }),
    removeFromCart: (productId) => dispatch({ type: 'REMOVE_FROM_CART', productId }),
    placeOrder: async (address) => {
      const total = state.cart.reduce((sum, ci) => sum + ci.product.price * ci.qty, 0);
      const order: Order = {
        id: 'ord_' + Date.now(),
        items: state.cart,
        address,
        total,
        createdAt: Date.now()
      };
      dispatch({ type: 'ADD_ORDER', order });
      dispatch({ type: 'CLEAR_CART' });
      return order;
    },
    upsertAddress: (address) => dispatch({ type: 'UPSERT_ADDRESS', address }),
    selectAddress: (addressId) => dispatch({ type: 'SELECT_ADDRESS', addressId })
  }), [state]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}


