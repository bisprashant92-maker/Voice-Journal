// Figma Design Theme - Exact colors from Alternate Themes for Voice Journal
// FIXED LIGHT THEME ONLY - Does not change with system light/dark mode
// Colors extracted from Figma design files

export const Colors = {
  // FIXED LIGHT THEME - Always use this regardless of system settings
  light: {
    // Background colors - Very light peach/pink gradient
    background: '#FDFDFD', // Almost white with slight pink tint (top of gradient)
    backgroundGradientStart: '#F8F0F8', // Very pale lavender/pink (top)
    backgroundGradientEnd: '#FFFFFF', // Pure white (bottom)
    surface: '#FFFFFF', // Pure white for cards
    surfaceSecondary: 'rgba(255, 255, 255, 0.9)', // White with 90% opacity (bg-white/90)
    
    // Text colors
    text: '#333333', // Dark gray for main text (oklch(0.145 0 0) equivalent)
    textSecondary: '#717182', // Medium gray for secondary text (#717182)
    textTertiary: '#AAAAAA', // Light gray for placeholders/tertiary text
    textMuted: '#717182', // Muted foreground
    
    // Primary gradient colors (Orange to Rose/Pink)
    // Used in buttons, active states, quote cards
    gradientOrange: '#FFA07A', // Orange-300 equivalent (soft orange)
    gradientOrangeDark: '#FB923C', // Orange-400 (darker orange for hover)
    gradientRose: '#FFB6C1', // Rose-300 equivalent (soft pink/rose)
    gradientRoseDark: '#FB7185', // Rose-400 (darker rose for hover)
    gradientPink: '#FFC0CB', // Pink-300 equivalent (light pink)
    gradientPurple: '#DDA0DD', // Purple-300 equivalent (light purple)
    gradientPurpleDark: '#A855F7', // Purple-400 (darker purple)
    
    // Quote card gradient (from-orange-300 via-rose-300 to-pink-300)
    quoteGradientStart: '#FFA07A', // Orange-300
    quoteGradientMiddle: '#FFB6C1', // Rose-300
    quoteGradientEnd: '#FFC0CB', // Pink-300
    
    // Button gradient (from-orange-300 to-rose-300)
    buttonGradientStart: '#FFA07A', // Orange-300
    buttonGradientEnd: '#FFB6C1', // Rose-300
    buttonGradientHoverStart: '#FB923C', // Orange-400
    buttonGradientHoverEnd: '#FB7185', // Rose-400
    
    // Calendar active gradient (from-pink-300 to-purple-300)
    calendarActiveStart: '#FFC0CB', // Pink-300
    calendarActiveEnd: '#DDA0DD', // Purple-300
    
    // Accent colors
    accent: '#E91E63', // Vibrant pink/magenta (rose-500) for active icons, text
    accentRose: '#F43F5E', // Rose-500 (alternative)
    accentPurple: '#800080', // Dark purple for entry dots
    
    // Primary (from Figma CSS)
    primary: '#030213', // Very dark blue/black
    primaryForeground: '#FFFFFF', // White text on primary
    
    // UI elements
    border: 'rgba(0, 0, 0, 0.1)', // 10% opacity black border
    borderLight: '#E5E5EA', // Very light gray border
    borderRose: '#FFE0E5', // Rose-100 for borders
    inputBackground: '#F3F3F5', // Light gray input background
    
    // Status colors
    success: '#00C853', // Green-500 equivalent (bright green)
    error: '#D4183D', // Destructive red (from Figma)
    warning: '#FFA07A', // Orange
    info: '#7BB7D9', // Soft blue
    
    // Purple shades for calendar
    purpleLight: '#F3E5F5', // Purple-100 equivalent
    purpleMedium: '#DDA0DD', // Purple-300
    purpleDark: '#800080', // Dark purple
    
    // Shadows
    shadow: 'rgba(0, 0, 0, 0.1)', // 10% opacity for subtle shadows
    shadowSm: 'rgba(0, 0, 0, 0.05)', // 5% opacity
  },
  
  // DARK MODE - NOT USED (Fixed to light theme only)
  // Kept for type safety but should never be accessed
  dark: {
    background: '#FDFDFD', // Same as light (fixed theme)
    surface: '#FFFFFF',
    text: '#333333',
    textSecondary: '#717182',
    // ... (same as light - fixed theme)
  },
};

// Spacing system - 8pt grid (from Figma)
export const Spacing = {
  xxs: 2,
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
};

// Border radius system (from Figma)
export const BorderRadius = {
  xs: 4,
  sm: 8,
  md: 12, // Standard border radius
  lg: 16, // Large (rounded-xl)
  xl: 24, // Extra large (rounded-2xl)
  xxl: 32,
  full: 9999, // Full round (rounded-full)
};

// Typography system (from Figma)
export const Typography = {
  // Display text
  display: {
    fontSize: 40,
    fontWeight: '700' as const,
    lineHeight: 48,
  },
  
  // Headings
  h1: {
    fontSize: 32, // text-3xl equivalent
    fontWeight: '700' as const,
    lineHeight: 40,
  },
  h2: {
    fontSize: 28, // text-2xl
    fontWeight: '600' as const,
    lineHeight: 36,
  },
  h3: {
    fontSize: 24, // text-xl
    fontWeight: '600' as const,
    lineHeight: 32,
  },
  h4: {
    fontSize: 20, // text-lg
    fontWeight: '600' as const,
    lineHeight: 28,
  },
  h5: {
    fontSize: 18,
    fontWeight: '600' as const,
    lineHeight: 24,
  },
  
  // Body text
  body: {
    fontSize: 16, // text-base
    fontWeight: '400' as const,
    lineHeight: 24,
  },
  bodyLarge: {
    fontSize: 18,
    fontWeight: '400' as const,
    lineHeight: 28,
  },
  bodySmall: {
    fontSize: 14, // text-sm
    fontWeight: '400' as const,
    lineHeight: 20,
  },
  
  // Special text
  caption: {
    fontSize: 12, // text-xs
    fontWeight: '400' as const,
    lineHeight: 16,
  },
  overline: {
    fontSize: 11,
    fontWeight: '600' as const,
    lineHeight: 16,
    letterSpacing: 0.8,
    textTransform: 'uppercase' as const,
  },
  button: {
    fontSize: 16,
    fontWeight: '600' as const,
    lineHeight: 24,
  },
  buttonSmall: {
    fontSize: 14,
    fontWeight: '600' as const,
    lineHeight: 20,
  },
};

// Shadow system - Subtle shadows like Figma
export const Shadows = {
  xs: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08, // shadow-sm equivalent
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.16, // shadow-lg equivalent
    shadowRadius: 16,
    elevation: 8,
  },
  xl: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.2,
    shadowRadius: 24,
    elevation: 12,
  },
  // Enhanced shadows for 3D button effect
  button: {
    shadowColor: '#FFA07A', // Orange shadow tint
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 8,
  },
  buttonPressed: {
    shadowColor: '#FFA07A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  buttonLarge: {
    shadowColor: '#FFA07A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 16,
    elevation: 12,
  },
};

// Animation timings
export const Animations = {
  fast: 150,
  normal: 250,
  slow: 350,
  verySlow: 500,
};

// Gradient helper functions
export const Gradients = {
  // Quote card gradient (from-orange-300 via-rose-300 to-pink-300)
  quoteCard: {
    colors: ['#FFA07A', '#FFB6C1', '#FFC0CB'] as const,
    start: { x: 0, y: 0 },
    end: { x: 1, y: 1 },
  },
  
  // Button gradient (from-orange-300 to-rose-300) - horizontal for base
  button: {
    colors: ['#FFA07A', '#FFB6C1'] as const,
    start: { x: 0, y: 0 },
    end: { x: 1, y: 0 },
  },
  
  // Button hover gradient (from-orange-400 to-rose-400)
  buttonHover: {
    colors: ['#FB923C', '#FB7185'] as const,
    start: { x: 0, y: 0 },
    end: { x: 1, y: 0 },
  },
  
  // 3D button gradient overlay (top-to-bottom for depth)
  buttonOverlay: {
    colors: ['rgba(255, 255, 255, 0.25)', 'rgba(255, 255, 255, 0)', 'rgba(0, 0, 0, 0.08)'] as const,
    start: { x: 0, y: 0 },
    end: { x: 0, y: 1 },
    locations: [0, 0.5, 1] as number[],
  },
  
  // Enhanced button gradient with depth (for main CTA buttons)
  button3D: {
    colors: ['#FFB085', '#FFA07A', '#FFB6C1', '#FFA8B8'] as const, // Lighter top, darker bottom
    start: { x: 0, y: 0 },
    end: { x: 0, y: 1 },
    locations: [0, 0.3, 0.7, 1] as number[],
  },
  
  // Calendar active gradient (from-pink-300 to-purple-300)
  calendarActive: {
    colors: ['#FFC0CB', '#DDA0DD'] as const,
    start: { x: 0, y: 0 },
    end: { x: 1, y: 0 },
  },
  
  // Background gradient (very subtle peach/pink to white)
  background: {
    colors: ['#F8F0F8', '#FFFFFF'] as const,
    start: { x: 0, y: 0 },
    end: { x: 0, y: 1 },
  },
};

// Common styles helper
export const commonStyles = {
  // Card style - White with subtle shadow
  card: {
    backgroundColor: Colors.light.surface,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    ...Shadows.sm,
  },
  
  // Card with 90% opacity white
  cardTransparent: {
    backgroundColor: Colors.light.surfaceSecondary,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    ...Shadows.sm,
  },
  
  // Container style
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  
  // Button with gradient
  gradientButton: {
    borderRadius: BorderRadius.xl,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    ...Shadows.lg,
  },
};
