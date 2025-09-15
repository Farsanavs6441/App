export const Colors = {
  primary: '#000000',
  secondary: '#666666',
  accent: '#FF6B6B',
  background: '#FFFFFF',
  surface: '#F5F5F5',
  text: {
    primary: '#000000',
    secondary: '#666666',
    light: '#999999',
    inverse: '#FFFFFF',
    borderColor:'#daa581ff'
  },
  border: '#E0E0E0',
  success: '#4CAF50',
  warning: '#FF9800',
  error: '#F44336',
  info: '#2196F3',
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
  // Specific spacing for components
  cardPadding: 16,
  chipSpacing: 12,
  listSpacing: 20,
  sectionSpacing: 24,
};

export const Typography = {
  title: {
    fontSize: 24,
    fontWeight: '700' as const,
    lineHeight: 30,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '600' as const,
    lineHeight: 24,
  },
  body: {
    fontSize: 14,
    fontWeight: '400' as const,
    lineHeight: 20,
  },
  bodyMedium: {
    fontSize: 14,
    fontWeight: '500' as const,
    lineHeight: 20,
  },
  caption: {
    fontSize: 12,
    fontWeight: '400' as const,
    lineHeight: 16,
  },
  captionMedium: {
    fontSize: 12,
    fontWeight: '500' as const,
    lineHeight: 16,
  },
  tiny: {
    fontSize: 10,
    fontWeight: '400' as const,
    lineHeight: 14,
  },
  // Chip specific typography
  chip: {
    fontSize: 13,
    fontWeight: '500' as const,
    lineHeight: 18,
  },
};

export const BorderRadius = {
  small: 4,
  medium: 8,
  large: 12,
  xl: 16,
  xxl: 20,
  round: 999,
};

// Animation constants
export const Animation = {
  timing: {
    fast: 200,
    medium: 300,
    slow: 500,
  },
  spring: {
    damping: 15,
    stiffness: 150,
  },
  easing: {
    standard: 'ease-out',
    emphasized: 'cubic-bezier(0.2, 0, 0, 1)',
  },
};

// Accessibility constants
export const Accessibility = {
  minTouchTarget: 44,
  hitSlop: { top: 10, bottom: 10, left: 10, right: 10 },
  reducedMotion: false, // Can be set based on user preferences
};