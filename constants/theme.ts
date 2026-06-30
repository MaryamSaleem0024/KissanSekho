import { Platform } from 'react-native';

/**
 * Kissan Sekho — brand theme.
 * Palette: agricultural green + wheat gold accent on warm paper background.
 * Designed for a Gen-Z farmer audience: high contrast, earthy, trustworthy.
 */

const brandGreen = '#2E7D32';
const brandGreenDark = '#1B5E20';
const brandGold = '#E0A526';
const brandGoldSoft = '#F4B740';

export const Colors = {
  light: {
    text: '#1F2A1D',
    textMuted: '#5F6B5A',
    background: '#FAF8F2',
    surface: '#FFFFFF',
    surfaceAlt: '#F1EDE2',
    primary: brandGreen,
    primaryDark: brandGreenDark,
    accent: brandGold,
    accentSoft: brandGoldSoft,
    border: '#E2DCCB',
    error: '#C62828',
    success: '#2E7D32',
    tint: brandGreen,
    icon: '#5F6B5A',
    tabIconDefault: '#5F6B5A',
    tabIconSelected: brandGreen,
  },
  dark: {
    text: '#ECEDEE',
    textMuted: '#A9B0A4',
    background: '#121610',
    surface: '#1C2218',
    surfaceAlt: '#222A1C',
    primary: brandGoldSoft,
    primaryDark: brandGreen,
    accent: brandGold,
    accentSoft: brandGoldSoft,
    border: '#2E3626',
    error: '#EF5350',
    success: '#81C784',
    tint: brandGoldSoft,
    icon: '#A9B0A4',
    tabIconDefault: '#A9B0A4',
    tabIconSelected: brandGoldSoft,
  },
};

export const Fonts = Platform.select({
  ios: {
    sans: 'system-ui',
    serif: 'ui-serif',
    rounded: 'ui-rounded',
    mono: 'ui-monospace',
  },
  default: {
    sans: 'normal',
    serif: 'serif',
    rounded: 'normal',
    mono: 'monospace',
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded: "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});

export const Radius = {
  sm: 8,
  md: 14,
  lg: 20,
  xl: 28,
  pill: 999,
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};
