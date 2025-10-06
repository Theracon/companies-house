/**
 * Branding System
 * 
 * Centralized design tokens for consistent styling across the application.
 * This ensures visual consistency and makes theme updates easier.
 */

export const branding = {
  /**
   * Color palette extracted from Chakra theme
   */
  colors: {
    // Primary brand colors
    brand: {
      50: '#f6f7ff',
      100: '#dadfff',
      200: '#b9c2ff',
      300: '#909fff',
      400: '#798bff',
      500: '#586eff',
      600: '#4459e8',
      700: '#3747bb',
      800: '#2e3d9e',
      900: '#212c72',
    },
    
    // Grayscale
    gray: {
      50: '#f9fafa',
      100: '#f0f1f3',
      200: '#e6e7eb',
      300: '#d1d4da',
      400: '#aaadb2',
      500: '#7d7f82',
      600: '#535457',
      700: '#363738',
      800: '#1f2021',
      900: '#19191a',
    },
    
    // Semantic colors
    success: '#25b272',
    warning: '#FFC107',
    error: '#ef4444',
    info: '#3b82f6',
  },

  /**
   * Spacing scale (in pixels)
   * Use multiples of 4 for consistent spacing
   */
  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
    '2xl': 24,
    '3xl': 32,
    '4xl': 40,
    '5xl': 48,
    '6xl': 64,
  },

  /**
   * Typography scale
   */
  typography: {
    fontSizes: {
      xs: '0.75rem',    // 12px
      sm: '0.875rem',   // 14px
      md: '1rem',       // 16px
      lg: '1.125rem',   // 18px
      xl: '1.25rem',    // 20px
      '2xl': '1.5rem',  // 24px
      '3xl': '1.875rem',// 30px
      '4xl': '2.25rem', // 36px
    },
    fontWeights: {
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
    },
    lineHeights: {
      tight: 1.25,
      normal: 1.5,
      relaxed: 1.75,
    },
  },

  /**
   * Border radius values
   */
  borderRadius: {
    sm: '0.25rem',   // 4px
    md: '0.5rem',    // 8px
    lg: '0.75rem',   // 12px
    xl: '1rem',      // 16px
    '2xl': '1.5rem', // 24px
    full: '9999px',
  },

  /**
   * Shadow values
   */
  shadows: {
    sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
    '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    card: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    cardHover: '0 10px 15px -3px rgba(0, 0, 0, 0.07)',
  },

  /**
   * Transition durations (in milliseconds)
   */
  transitions: {
    fast: 150,
    normal: 250,
    slow: 350,
  },

  /**
   * Responsive breakpoints (in pixels)
   */
  breakpoints: {
    sm: 480,
    md: 768,
    lg: 1024,
    xl: 1280,
    '2xl': 1536,
  },

  /**
   * Z-index scale
   */
  zIndex: {
    dropdown: 1000,
    sticky: 1020,
    fixed: 1030,
    modalBackdrop: 1040,
    modal: 1050,
    popover: 1060,
    tooltip: 1070,
  },
} as const;

/**
 * Helper function to get spacing value
 */
export const spacing = (key: keyof typeof branding.spacing): number => {
  return branding.spacing[key];
};

/**
 * Helper function to get color value
 */
export const color = (path: string): string => {
  const parts = path.split('.');
  let value: any = branding.colors;
  
  for (const part of parts) {
    value = value?.[part];
  }
  
  return typeof value === 'string' ? value : '';
};
