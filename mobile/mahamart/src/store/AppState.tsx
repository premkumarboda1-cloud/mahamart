import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { supabase } from '../api/supabaseClient';

export type User = {
  id: string;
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
      const [, c, a, o] = await Promise.all([
        AsyncStorage.removeItem(STORAGE_KEYS.user),
        AsyncStorage.getItem(STORAGE_KEYS.cart),
        AsyncStorage.getItem(STORAGE_KEYS.addresses),
        AsyncStorage.getItem(STORAGE_KEYS.orders)
      ]);
      if (c) setCart(JSON.parse(c));
      if (a) setAddresses(JSON.parse(a));
      if (o) setOrders(JSON.parse(o));
    })();
  }, []);

  useEffect(() => {
    const syncSession = async () => {
      const { data } = await supabase.auth.getSession();
      const sessionUser = data.session?.user;
      if (!sessionUser) {
        setUser(null);
        return;
      }
      const { data: profile } = await supabase
        .from('profiles')
        .select('first_name,last_name,phone')
        .eq('id', sessionUser.id)
        .maybeSingle();

      setUser({
        id: sessionUser.id,
        phone: profile?.phone ?? sessionUser.phone ?? '',
        firstName: profile?.first_name ?? '',
        lastName: profile?.last_name ?? ''
      });
    };

    syncSession();
    const {
      data: subscription
    } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session?.user) {
        setUser(null);
        return;
      }
      (async () => {
        const { data: profile } = await supabase
          .from('profiles')
          .select('first_name,last_name,phone')
          .eq('id', session.user.id)
          .maybeSingle();
        setUser({
          id: session.user.id,
          phone: profile?.phone ?? session.user.phone ?? '',
          firstName: profile?.first_name ?? '',
          lastName: profile?.last_name ?? ''
        });
      })();
    });

    return () => subscription?.subscription?.unsubscribe();
  }, []);
  useEffect(() => {
    AsyncStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  }, [cart]);
  useEffect(() => {
    AsyncStorage.setItem(STORAGE_KEYS.addresses, JSON.stringify(addresses));
  }, [addresses]);
  useEffect(() => {
    AsyncStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
  }, [orders]);

  const normalizePhone = (phone: string) => {
    const digits = phone.replace(/\D/g, '');
    if (digits.length === 10) {
      return `+91${digits}`;
    }
    if (digits.length === 11 && digits.startsWith('0')) {
      return `+91${digits.slice(1)}`;
    }
    if (digits.length === 12 && digits.startsWith('91')) {
      return `+${digits}`;
    }
    if (digits.startsWith('+')) {
      return digits;
    }
    throw new Error('Enter a valid mobile number including country code.');
  };

  const startLogin: AppStateValue['startLogin'] = async (phone, firstName, lastName) => {
    const formatted = normalizePhone(phone);
    const { error } = await supabase.auth.signInWithOtp({ phone: formatted });
    if (error) throw error;
    setPendingLogin({ phone: formatted, firstName, lastName });
  };

  const verifyOtp: AppStateValue['verifyOtp'] = async (otp) => {
    if (!pendingLogin) return false;
    const { phone, firstName, lastName } = pendingLogin;

    const { data, error } = await supabase.auth.verifyOtp({
      phone,
      token: otp,
      type: 'sms'
    });
    if (error || !data.session?.user) {
      return false;
    }

    const authUser = data.session.user;

    const { data: existingProfile } = await supabase
      .from('profiles')
      .select('first_name,last_name,phone')
      .eq('id', authUser.id)
      .maybeSingle();

    const mergedFirst = firstName || existingProfile?.first_name || '';
    const mergedLast = lastName || existingProfile?.last_name || '';
    const mergedPhone = phone ?? existingProfile?.phone ?? authUser.phone ?? '';

    if (firstName || lastName || !existingProfile) {
      await supabase
        .from('profiles')
        .upsert(
          {
            id: authUser.id,
            phone: mergedPhone,
            first_name: mergedFirst,
            last_name: mergedLast
          },
          { onConflict: 'id' }
        );
    }

    setUser({
      id: authUser.id,
      phone: mergedPhone,
      firstName: mergedFirst,
      lastName: mergedLast
    });
    setPendingLogin(null);

    if (pendingAddToCart) {
      setCart((prev) => {
        const found = prev.find((ci) => ci.product.id === pendingAddToCart!.id);
        if (found) {
          return prev.map((ci) => (ci.product.id === pendingAddToCart!.id ? { ...ci, quantity: ci.quantity + 1 } : ci));
        }
        return [...prev, { product: pendingAddToCart!, quantity: 1 }];
      });
      setPendingAddToCart(null);
    }
    return true;
  };

  const logout = async () => {
    await supabase.auth.signOut();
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




