export const Colors = {
  // Backgrounds
  background: '#0F0F14',
  surface: '#1A1A24',
  surfaceElevated: '#22222F',
  surfaceSubtle: '#13131C',

  // Accents
  primary: '#7C6FCD',
  primaryLight: '#9D92D8',
  primaryDim: '#4A4180',
  secondary: '#5B9B8A',
  secondaryLight: '#7BBDAC',
  secondaryDim: '#3A6B5E',

  // Text
  textPrimary: '#E8E8F0',
  textSecondary: '#8888AA',
  textDisabled: '#4A4A66',
  textInverse: '#0F0F14',

  // Semantic
  success: '#5B9B8A',
  warning: '#C4956A',
  error: '#C46A6A',
  info: '#6A8FC4',

  // UI
  border: '#2A2A3C',
  borderSubtle: '#1E1E2C',
  overlay: 'rgba(15, 15, 20, 0.7)',
  scrim: 'rgba(0, 0, 0, 0.5)',

  // Always fixed
  white: '#FFFFFF',
  black: '#000000',
  transparent: 'transparent',
} as const;

export const Spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  xxxl: 32,
  huge: 40,
  massive: 48,
  giant: 64,
} as const;

export const Radius = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  xxl: 24,
  full: 9999,
} as const;

export const Typography = {
  family: {
    regular: 'System',
    mono: 'SpaceMono',
  },
  size: {
    xs: 11,
    sm: 13,
    md: 15,
    lg: 17,
    xl: 20,
    xxl: 24,
    xxxl: 28,
    display: 34,
    hero: 42,
  },
  weight: {
    regular: '400',
    medium: '500',
    semibold: '600',
    bold: '700',
    extrabold: '800',
  },
  lineHeight: {
    tight: 1.2,
    snug: 1.35,
    normal: 1.5,
    relaxed: 1.65,
  },
} as const;

export const Shadow = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    elevation: 12,
  },
  glow: {
    shadowColor: '#7C6FCD',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
} as const;

export type ColorKey = keyof typeof Colors;
export type SpacingKey = keyof typeof Spacing;
export type RadiusKey = keyof typeof Radius;
