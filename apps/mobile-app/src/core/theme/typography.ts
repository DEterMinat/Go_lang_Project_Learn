import { TextStyle } from 'react-native';

// Aurora Luxury Typography System
// Using system fonts with elegant styling

export const AppFonts = {
  // Display fonts for headlines
  display: 'System',
  displayBold: 'System',
  // Body fonts for content
  body: 'System',
  bodyMedium: 'System',
  bodyBold: 'System',
};

// Font weights for different emphasis levels
export const FontWeights = {
  light: '300' as const,
  regular: '400' as const,
  medium: '500' as const,
  semibold: '600' as const,
  bold: '700' as const,
  extrabold: '800' as const,
};

export const AppTypography: Record<string, TextStyle> = {
  // Display - Large Headlines (Hero sections)
  displayLarge: {
    fontFamily: AppFonts.displayBold,
    fontSize: 48,
    fontWeight: '800',
    letterSpacing: -1.5,
    lineHeight: 56,
  },
  displayMedium: {
    fontFamily: AppFonts.displayBold,
    fontSize: 36,
    fontWeight: '700',
    letterSpacing: -1,
    lineHeight: 44,
  },
  displaySmall: {
    fontFamily: AppFonts.display,
    fontSize: 28,
    fontWeight: '600',
    letterSpacing: -0.5,
    lineHeight: 36,
  },
  
  // Headlines
  h1: {
    fontFamily: AppFonts.displayBold,
    fontSize: 32,
    fontWeight: '700',
    letterSpacing: -0.5,
    lineHeight: 40,
  },
  h2: {
    fontFamily: AppFonts.displayBold,
    fontSize: 24,
    fontWeight: '600',
    letterSpacing: -0.3,
    lineHeight: 32,
  },
  h3: {
    fontFamily: AppFonts.bodyBold,
    fontSize: 20,
    fontWeight: '600',
    letterSpacing: 0,
    lineHeight: 28,
  },
  h4: {
    fontFamily: AppFonts.bodyBold,
    fontSize: 18,
    fontWeight: '600',
    letterSpacing: 0,
    lineHeight: 24,
  },
  
  // Body Text
  bodyLarge: {
    fontFamily: AppFonts.body,
    fontSize: 18,
    fontWeight: '400',
    lineHeight: 28,
    letterSpacing: 0.2,
  },
  body: {
    fontFamily: AppFonts.body,
    fontSize: 16,
    fontWeight: '400',
    lineHeight: 24,
    letterSpacing: 0.1,
  },
  bodyMedium: {
    fontFamily: AppFonts.bodyMedium,
    fontSize: 16,
    fontWeight: '500',
    lineHeight: 24,
    letterSpacing: 0.1,
  },
  bodySmall: {
    fontFamily: AppFonts.body,
    fontSize: 14,
    fontWeight: '400',
    lineHeight: 20,
    letterSpacing: 0.1,
  },
  bodyTiny: {
    fontFamily: AppFonts.body,
    fontSize: 12,
    fontWeight: '400',
    lineHeight: 16,
    letterSpacing: 0.1,
  },
  
  // Labels & Buttons
  labelLarge: {
    fontFamily: AppFonts.bodyBold,
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.5,
    lineHeight: 24,
  },
  labelMedium: {
    fontFamily: AppFonts.bodyMedium,
    fontSize: 14,
    fontWeight: '500',
    letterSpacing: 0.5,
    lineHeight: 20,
  },
  labelSmall: {
    fontFamily: AppFonts.body,
    fontSize: 12,
    fontWeight: '500',
    letterSpacing: 0.5,
    lineHeight: 16,
  },
  
  // Button text
  buttonLarge: {
    fontFamily: AppFonts.bodyBold,
    fontSize: 18,
    fontWeight: '600',
    letterSpacing: 1,
    lineHeight: 24,
    textTransform: 'uppercase',
  },
  buttonMedium: {
    fontFamily: AppFonts.bodyBold,
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.8,
    lineHeight: 20,
    textTransform: 'uppercase',
  },
  buttonSmall: {
    fontFamily: AppFonts.bodyMedium,
    fontSize: 14,
    fontWeight: '500',
    letterSpacing: 0.5,
    lineHeight: 18,
  },
  
  // Special Styles
  caption: {
    fontFamily: AppFonts.body,
    fontSize: 11,
    fontWeight: '500',
    letterSpacing: 2,
    lineHeight: 16,
    textTransform: 'uppercase',
  },
  overline: {
    fontFamily: AppFonts.bodyMedium,
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 2.5,
    lineHeight: 14,
    textTransform: 'uppercase',
  },
  badge: {
    fontFamily: AppFonts.bodyBold,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1,
    lineHeight: 12,
    textTransform: 'uppercase',
  },
  price: {
    fontFamily: AppFonts.displayBold,
    fontSize: 24,
    fontWeight: '700',
    letterSpacing: -0.5,
    lineHeight: 28,
  },
  priceLarge: {
    fontFamily: AppFonts.displayBold,
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -1,
    lineHeight: 36,
  },
};
