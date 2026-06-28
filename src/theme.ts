export const colors = {
  primary: '#6C63FF',
  bg: '#F8F9FA',
  card: '#FFF',
  text: '#1A1A2E',
  danger: '#EF4444',
  success: '#10B981',
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 20,
} as const;

export const theme = {
  colors,
  spacing,
  radius,
} as const;

export default theme;
