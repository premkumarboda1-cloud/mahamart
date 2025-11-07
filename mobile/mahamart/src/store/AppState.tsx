import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type User = {
  phone: string;
  firstName: string;
  lastName: string;
};

export type Product = {
  id: string;
  name: string;
  price: number;
  category?: string;
  imageUrl?: string;
  image?: any;
};

export type CartItem = {
  product: Product;
  quantity: number;
};

export type Address = {
  id: string;
  label: string; // e.g., Home / Work
  addressLine: string;
  city?: string;
  postalCode?: string;
  latitude?: number;
  longitude?: number;
  isDefault?: boolean;
};

export type Order = {
  id: string;
  createdAt: number;
  items: CartItem[];
  total: number;
  addressId: string;
};

const STORAGE_KEYS = {
  user: 'MM_USER',
  cart: 'MM_CART',
  addresses: 'MM_ADDRESSES',
  orders: 'MM_ORDERS'
} as const;

const DEV_OTP = '1234';

type AppStateValue = {
  user?: User | null;
  isAuthenticated: boolean;
  pendingLogin?: { phone: string; firstName: string; lastName: string } | null;
  pendingAddToCart?: Product | null;
  cart: CartItem[];
  addresses: Address[];
  orders: Order[];
  // auth
  startLogin: (phone: string, firstName: string, lastName: string) => Promise<void>;
  verifyOtp: (otp: string) => Promise<boolean>;
  logout: () => Promise<void>;
  // cart
  addToCart: (product: Product) => void;
  enqueueAddToCart: (product: Product) => void;
  updateQty: (productId: string, quantity: number) => void;
  clearCart: () => void;
  // address
  upsertAddress: (addr: Omit<Address, 'id'> & { id?: string }) => void;
  setDefaultAddress: (id: string) => void;
  // order
  placeOrder: (addressId: string) => Promise<Order>;
};

const AppStateContext = createContext<AppStateValue | undefined>(undefined);

export const AppStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [pendingLogin, setPendingLogin] = useState<AppStateValue['pendingLogin']>(null);
  const [pendingAddToCart, setPendingAddToCart] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    (async () => {
      const [u, c, a, o] = await Promise.all([
        AsyncStorage.getItem(STORAGE_KEYS.user),
        AsyncStorage.getItem(STORAGE_KEYS.cart),
        AsyncStorage.getItem(STORAGE_KEYS.addresses),
        AsyncStorage.getItem(STORAGE_KEYS.orders)
      ]);
      if (u) setUser(JSON.parse(u));
      if (c) setCart(JSON.parse(c));
      if (a) setAddresses(JSON.parse(a));
      if (o) setOrders(JSON.parse(o));
    })();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem(STORAGE_KEYS.user, JSON.stringify(user ?? null));
  }, [user]);
  useEffect(() => {
    AsyncStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  }, [cart]);
  useEffect(() => {
    AsyncStorage.setItem(STORAGE_KEYS.addresses, JSON.stringify(addresses));
  }, [addresses]);
  useEffect(() => {
    AsyncStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
  }, [orders]);

  const startLogin: AppStateValue['startLogin'] = async (phone, firstName, lastName) => {
    setPendingLogin({ phone, firstName, lastName });
  };

  const verifyOtp: AppStateValue['verifyOtp'] = async (otp) => {
    const ok = otp === DEV_OTP && !!pendingLogin;
    if (ok && pendingLogin) {
      setUser({ phone: pendingLogin.phone, firstName: pendingLogin.firstName, lastName: pendingLogin.lastName });
      setPendingLogin(null);
      if (pendingAddToCart) {
        // after login, complete the pending add-to-cart action
        setCart((prev) => {
          const found = prev.find((ci) => ci.product.id === pendingAddToCart!.id);
          if (found) {
            return prev.map((ci) => (ci.product.id === pendingAddToCart!.id ? { ...ci, quantity: ci.quantity + 1 } : ci));
          }
          return [...prev, { product: pendingAddToCart!, quantity: 1 }];
        });
        setPendingAddToCart(null);
      }
    }
    return ok;
  };

  const logout = async () => {
    setUser(null);
  };

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const found = prev.find((ci) => ci.product.id === product.id);
      if (found) {
        return prev.map((ci) => (ci.product.id === product.id ? { ...ci, quantity: ci.quantity + 1 } : ci));
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const enqueueAddToCart: AppStateValue['enqueueAddToCart'] = (product) => {
    setPendingAddToCart(product);
  };

  const updateQty = (productId: string, quantity: number) => {
    setCart((prev) => prev
      .map((ci) => (ci.product.id === productId ? { ...ci, quantity } : ci))
      .filter((ci) => ci.quantity > 0));
  };

  const clearCart = () => setCart([]);

  const upsertAddress: AppStateValue['upsertAddress'] = (addr) => {
    setAddresses((prev) => {
      if (addr.id) {
        return prev.map((a) => (a.id === addr.id ? { ...a, ...addr } as Address : a));
      }
      const created: Address = { id: `addr_${Date.now()}`, ...addr } as Address;
      return [...prev, created];
    });
  };

  const setDefaultAddress = (id: string) => {
    setAddresses((prev) => prev.map((a) => ({ ...a, isDefault: a.id === id })));
  };

  const placeOrder: AppStateValue['placeOrder'] = async (addressId) => {
    const total = cart.reduce((sum, ci) => sum + ci.product.price * ci.quantity, 0);
    const order: Order = { id: `ord_${Date.now()}`, createdAt: Date.now(), items: cart, total, addressId };
    setOrders((prev) => [order, ...prev]);
    setCart([]);
    return order;
  };

  const value = useMemo<AppStateValue>(() => ({
    user,
    isAuthenticated: !!user,
    pendingLogin,
    pendingAddToCart,
    cart,
    addresses,
    orders,
    startLogin,
    verifyOtp,
    logout,
    addToCart,
    enqueueAddToCart,
    updateQty,
    clearCart,
    upsertAddress,
    setDefaultAddress,
    placeOrder
  }), [user, pendingLogin, pendingAddToCart, cart, addresses, orders]);

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
};

export const useAppState = () => {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used within AppStateProvider');
  return ctx;
};




