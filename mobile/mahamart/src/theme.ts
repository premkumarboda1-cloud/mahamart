export const colors = {
  // Palette inspired by the provided logo
  backgroundCream: '#F7F3E9',
  leafGreen: '#3E7A3F',
  oliveGreen: '#7A8F58',
  earthBrown: '#8B5E34',
  goldenWheat: '#C4A35A',
  riverBlue: '#4DB6E2',
  deepForest: '#2E2A1F',
  textMuted: '#5A574D',
  cardBg: '#FFFFFF',
  chipBg: '#EFE7D7',
  divider: 'rgba(0,0,0,0.08)'
} as const;

export const spacing = {
  xs: 6,
  sm: 10,
  md: 14,
  lg: 18,
  xl: 24,
  xxl: 32
} as const;

export const radii = {
  sm: 8,
  md: 12,
  lg: 18,
  xl: 24
} as const;

export const shadows = {
  card: {
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3
  }
} as const;

export const typography = {
  title: { fontSize: 22, fontWeight: '700', color: colors.deepForest },
  subtitle: { fontSize: 16, fontWeight: '600', color: colors.leafGreen },
  body: { fontSize: 14, color: colors.textMuted }
} as const;

export type Theme = typeof colors & typeof spacing & typeof radii & typeof shadows & typeof typography;




