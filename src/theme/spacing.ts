// Spacing scale (in dp). Use these instead of magic numbers for padding/margin.
export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const radius = {
  sm: 6,
  md: 12,
  lg: 20,
  pill: 999,
} as const;

// Minimum size for anything tappable (assignment: at least 44 pt / 48 dp).
export const MIN_TOUCH_TARGET = 48;
