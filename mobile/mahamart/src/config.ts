import Constants from 'expo-constants';

type ExtraConfig = {
  EXPO_PUBLIC_API_URL?: string;
};

const getExtra = (): ExtraConfig => {
  const expoConfig = (Constants.expoConfig as any)?.extra as ExtraConfig | undefined;
  const manifestExtra = (Constants.manifest as any)?.extra as ExtraConfig | undefined;
  return expoConfig ?? manifestExtra ?? {};
};

const { EXPO_PUBLIC_API_URL } = getExtra();

export const API_BASE_URL = EXPO_PUBLIC_API_URL ?? 'https://example.com/api';
export const REQUEST_TIMEOUT_MS = 12000;

