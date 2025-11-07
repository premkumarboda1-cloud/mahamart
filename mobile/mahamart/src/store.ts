import React, { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type Product = { id: string; name: string; price: number; image?: any };
export type CartItem = { product: Product; quantity: number };
export type Address = { id: string; label: string; latitude: number; longitude: number };
export type Order = { id: string; items: CartItem[]; total: number; createdAt: number; address?: Address };
export type User = { id: string; firstName: string; lastName: string; mobile: string } | null;

type State = {
  user: User;
  cart: CartItem[];
  addresses: Address[];
  orders: Order[];
  hydrated: boolean;
};

type Action =
  | { type: 'HYDRATE'; payload: Partial<State> }
  | { type: 'SET_USER'; payload: User }
  | { type: 'ADD_TO_CART'; payload: Product }
  | { type: 'REMOVE_FROM_CART'; payload: string }
  | { type: 'CHANGE_QTY'; payload: { productId: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'ADD_ADDRESS'; payload: Address }
  | { type: 'PLACE_ORDER'; payload: { address?: Address } };

const initialState: State = {
  user: null,
  cart: [],
  addresses: [],
  orders: [],
  hydrated: false
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'HYDRATE':
      return { ...state, ...action.payload, hydrated: true };
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'ADD_TO_CART': {
      const existing = state.cart.find(ci => ci.product.id === action.payload.id);
      const cart = existing
        ? state.cart.map(ci => ci.product.id === action.payload.id ? { ...ci, quantity: ci.quantity + 1 } : ci)
        : [...state.cart, { product: action.payload, quantity: 1 }];
      return { ...state, cart };
    }
    case 'REMOVE_FROM_CART':
      return { ...state, cart: state.cart.filter(ci => ci.product.id !== action.payload) };
    case 'CHANGE_QTY':
      return {
        ...state,
        cart: state.cart
          .map(ci => ci.product.id === action.payload.productId ? { ...ci, quantity: action.payload.quantity } : ci)
          .filter(ci => ci.quantity > 0)
      };
    case 'CLEAR_CART':
      return { ...state, cart: [] };
    case 'ADD_ADDRESS':
      return { ...state, addresses: [...state.addresses, action.payload] };
    case 'PLACE_ORDER': {
      const total = state.cart.reduce((sum, ci) => sum + ci.product.price * ci.quantity, 0);
      const order: Order = { id: `${Date.now()}`, items: state.cart, total, createdAt: Date.now(), address: action.payload.address };
      return { ...state, orders: [order, ...state.orders], cart: [] };
    }
    default:
      return state;
  }
}

type StoreContextType = {
  state: State;
  dispatch: React.Dispatch<Action>;
};

const StoreContext = createContext<StoreContextType>({} as any);

const STORAGE_KEY = 'mahamart_state_v1';

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) dispatch({ type: 'HYDRATE', payload: JSON.parse(raw) });
        else dispatch({ type: 'HYDRATE', payload: {} });
      } catch {
        dispatch({ type: 'HYDRATE', payload: {} });
      }
    })();
  }, []);

  useEffect(() => {
    if (!state.hydrated) return;
    AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ user: state.user, cart: state.cart, addresses: state.addresses, orders: state.orders })
    ).catch(() => {});
  }, [state.user, state.cart, state.addresses, state.orders, state.hydrated]);

  const value = useMemo(() => ({ state, dispatch }), [state]);
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  return useContext(StoreContext);
}


