// PATH: src/theme.js
// THE ONLY PLACE for colours, sizes, fonts, spacing, motion. Never type a raw value anywhere else.
import React, { createContext, useContext } from 'react';
import { Platform } from 'react-native';

export const lightColors = {
  bg: '#F5F3FA',                      // very light purplish white
  blobs: ['#9F7BFF', '#B9A0FF', '#D3C0FF'], // saturated violet glows behind the glass (keeps blur from looking dull)
  blobOpacity: 0.6,
  glassFill: 'rgba(255,255,255,0.62)', // cards (no blur)
  glassEdge: 'rgba(255,255,255,0.95)', // 1px glass shine
  blurFill: 'rgba(255,255,255,0.34)',  // on top of real blur (tab bar, sheets)
  vibrancy: 'rgba(140,105,255,0.12)',  // colour lift on top of blur so it never looks grey
  scrim: 'rgba(17,16,22,0.28)',
  text: '#111016',
  textSub: '#6B6679',
  textFaint: '#A29DB0',
  ink: '#111016',                      // "accent": solid black
  onInk: '#FFFFFF',
  track: 'rgba(17,16,22,0.08)',
  divider: 'rgba(17,16,22,0.07)',
  shadow: '#2A1F5C',
  chart: ['#111016', '#2E2B38', '#4B4757', '#6B6679', '#8E8A9A', '#B1ADBC', '#CDCAD6', '#E3E1EA'],
};

export const darkColors = {
  bg: '#0B0A10',
  blobs: ['#7B52FF', '#5A36E0', '#4129B8'],
  blobOpacity: 0.5,
  glassFill: 'rgba(255,255,255,0.08)',
  glassEdge: 'rgba(255,255,255,0.18)',
  blurFill: 'rgba(24,18,46,0.38)',
  vibrancy: 'rgba(140,105,255,0.16)',
  scrim: 'rgba(0,0,0,0.5)',
  text: '#F5F3FA',
  textSub: '#A29DB0',
  textFaint: '#6B6679',
  ink: '#FFFFFF',
  onInk: '#111016',
  track: 'rgba(255,255,255,0.12)',
  divider: 'rgba(255,255,255,0.08)',
  shadow: '#000000',
  chart: ['#FFFFFF', '#E3E1EA', '#CDCAD6', '#B1ADBC', '#8E8A9A', '#6B6679', '#4B4757', '#2E2B38'],
};

export const fonts = {
  regular: 'Inter_400Regular',
  medium: 'Inter_500Medium',
  semibold: 'Inter_600SemiBold',
  bold: 'Inter_700Bold',
};

export const type = {
  hero:   { fontFamily: fonts.bold,     fontSize: 56, lineHeight: 62, letterSpacing: -1.5 },
  title:  { fontFamily: fonts.bold,     fontSize: 28, lineHeight: 34, letterSpacing: -0.5 },
  h2:     { fontFamily: fonts.semibold, fontSize: 20, lineHeight: 26, letterSpacing: -0.2 },
  number: { fontFamily: fonts.semibold, fontSize: 17, lineHeight: 22 },
  body:   { fontFamily: fonts.medium,   fontSize: 16, lineHeight: 22 },
  small:  { fontFamily: fonts.medium,   fontSize: 13, lineHeight: 18 },
  micro:  { fontFamily: fonts.medium,   fontSize: 11, lineHeight: 14 },
};

export const space = { xs: 4, s: 8, m: 12, l: 16, xl: 20, xxl: 28, xxxl: 40 };
export const radius = { card: 24, sheet: 32, pill: 999, chip: 14, button: 18, icon: 14 };
export const layout = { screenPad: 20, tabBarHeight: 64, tabBarBottom: 16, tabGap: 12, plusSize: 64 };
export const motion = { press: 0.96, countMs: 600, ringMs: 800 };
export const glass = { intensity: 50, blurReduction: 4 };

// Shadows: iOS only. On Android a shadow under a see-through card looks dirty, so Android gets none.
export const shadows = (c) => ({
  card: Platform.select({
    ios: { shadowColor: c.shadow, shadowOpacity: 0.1, shadowRadius: 24, shadowOffset: { width: 0, height: 10 } },
    default: {},
  }),
  float: Platform.select({
    ios: { shadowColor: c.shadow, shadowOpacity: 0.18, shadowRadius: 28, shadowOffset: { width: 0, height: 12 } },
    default: {},
  }),
});

const ThemeContext = createContext({ scheme: 'light', c: lightColors });
export function ThemeProvider({ scheme, children }) {
  const c = scheme === 'dark' ? darkColors : lightColors;
  return <ThemeContext.Provider value={{ scheme, c }}>{children}</ThemeContext.Provider>;
}
export const useTheme = () => useContext(ThemeContext);
