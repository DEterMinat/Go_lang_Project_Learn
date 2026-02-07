// Luxe Gold Light Theme - Premium White & Gold Design System

export const AppColors = {
  // Primary Gold Accents
  primary: '#B8860B',             // Dark Goldenrod (Rich)
  primaryGlow: '#DAA520',         // Goldenrod
  primaryDark: '#996515',         // Deep Gold
  primaryLight: '#FFD700',        // Bright Gold
  primarySoft: '#FDF5E6',         // Old Lace (Light gold tint)
  
  // Secondary - Elegant Warm Tones
  secondary: '#8B4513',           // Saddle Brown
  secondaryLight: '#CD853F',      // Peru
  
  // Accent Colors
  accent: '#C9A227',              // Luxe Gold
  accentSoft: '#D4AF37',          // Metallic Gold
  
  // Light Theme Backgrounds
  backgroundLight: '#FFFFFF',           // Pure White
  backgroundLightSecondary: '#FAFAFA',  // Off White
  surfaceLight: '#FFFFFF',              // Card Surface
  surfaceElevated: '#F8F8F8',           // Elevated Surface
  cardLight: '#FFFFFF',                 // Card Background
  
  // For compatibility - map dark to light
  backgroundDark: '#FFFFFF',
  backgroundDarkSecondary: '#FAFAFA',
  surfaceDark: '#FFFFFF',
  cardDark: '#FFFFFF',
  
  // Typography Colors
  textPrimary: '#1A1A1A',         // Dark text
  textSecondary: '#666666',       // Medium gray
  textMuted: '#999999',           // Light gray
  textDark: '#1A1A1A',            // Dark text
  textGold: '#B8860B',            // Gold accent text
  textWhite: '#FFFFFF',           // White text (for dark surfaces)
  
  // Gradients - Luxe Gold Theme
  goldGradient: ['#FFD700', '#DAA520', '#B8860B'] as const,
  luxeGradient: ['#D4AF37', '#C9A227', '#B8860B'] as const,
  premiumGradient: ['#FFD700', '#F4C430', '#DAA520'] as const,
  warmGradient: ['#FFF8DC', '#FAEBD7', '#FFE4B5'] as const,
  lightGradient: ['#FFFFFF', '#FAFAFA', '#F5F5F5'] as const,
  heroGradient: ['#FFFEF7', '#FFF8E7', '#FFF5DB'] as const,
  softGoldGradient: ['rgba(218, 165, 32, 0.1)', 'rgba(218, 165, 32, 0.05)'] as const,
  
  // Keep aurora for some accents
  auroraGradient: ['#D4AF37', '#C9A227', '#B8860B'] as const,
  auroraGradientSoft: ['#FFD700', '#F4C430', '#DAA520'] as const,
  purpleGradient: ['#8B4513', '#A0522D', '#CD853F'] as const,
  tealGradient: ['#20B2AA', '#3CB371', '#2E8B57'] as const,
  pinkGradient: ['#DB7093', '#C71585', '#FF69B4'] as const,
  
  // Functional Colors
  success: '#2E8B57',             // Sea Green
  successGlow: '#3CB371',
  error: '#CD5C5C',               // Indian Red
  errorGlow: '#E9967A',
  warning: '#DAA520',             // Goldenrod
  warningGlow: '#FFD700',
  info: '#4682B4',                // Steel Blue
  infoGlow: '#5F9EA0',
  
  // Glass Effect Colors (Light mode)
  glass: 'rgba(255, 255, 255, 0.9)',
  glassBorder: 'rgba(218, 165, 32, 0.2)',
  glassHover: 'rgba(255, 255, 255, 0.95)',
  glassLight: 'rgba(255, 255, 255, 0.98)',
  glassGold: 'rgba(218, 165, 32, 0.08)',
  glassGoldBorder: 'rgba(218, 165, 32, 0.15)',
  glassDark: 'rgba(0, 0, 0, 0.03)',
  
  // Shadow Colors
  shadowLight: 'rgba(0, 0, 0, 0.08)',
  shadowMedium: 'rgba(0, 0, 0, 0.12)',
  shadowGold: 'rgba(218, 165, 32, 0.25)',
  shadowDark: 'rgba(0, 0, 0, 0.15)',
  
  // Border Colors
  borderLight: 'rgba(0, 0, 0, 0.06)',
  borderGold: 'rgba(218, 165, 32, 0.3)',
  
  // New compatibility
  pink: '#DB7093',
  pinkGlow: '#FF69B4',
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
};

export const BorderRadius = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  full: 9999,
};

// Shadow presets for light theme
export const Shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 8,
  },
  xl: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 12,
  },
  gold: {
    shadowColor: '#DAA520',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 8,
  },
  glow: {
    shadowColor: '#DAA520',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  purpleGlow: {
    shadowColor: '#8B4513',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 15,
    elevation: 8,
  },
};
