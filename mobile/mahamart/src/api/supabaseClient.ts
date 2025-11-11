import 'react-native-url-polyfill/auto';
import 'react-native-get-random-values';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { API_BASE_URL } from '../config';
import Constants from 'expo-constants';

type ExtraConfig = {
  EXPO_PUBLIC_SUPABASE_URL?: string;
  EXPO_PUBLIC_SUPABASE_ANON_KEY?: string;
};

const getSupabaseConfig = (): ExtraConfig => {
  const expoConfigExtra = (Constants.expoConfig as any)?.extra as ExtraConfig | undefined;
  const manifestExtra = (Constants.manifest as any)?.extra as ExtraConfig | undefined;
  return expoConfigExtra ?? manifestExtra ?? {};
};

const { EXPO_PUBLIC_SUPABASE_URL, EXPO_PUBLIC_SUPABASE_ANON_KEY } = getSupabaseConfig();

if (!EXPO_PUBLIC_SUPABASE_URL || !EXPO_PUBLIC_SUPABASE_ANON_KEY) {
  console.warn('Supabase credentials are not configured. Set EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY in app.json or env.');
}

export const supabaseUrl = EXPO_PUBLIC_SUPABASE_URL ?? `${API_BASE_URL.replace(/\/$/, '')}/supabase`;
export const supabaseAnonKey = EXPO_PUBLIC_SUPABASE_ANON_KEY ?? '';

export const supabase: SupabaseClient = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    storageKey: 'mahamart-supabase-auth'
  }
});

