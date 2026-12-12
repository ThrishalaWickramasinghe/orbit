// All app colours live here. Screens and components import from the theme,
// never hard-coded hex values, so the look stays consistent (and a dark
// palette can be added later for the dark-mode bonus).
export const colors = {
  primary: '#3B4CCA',
  primaryDark: '#26338F',
  accent: '#F5A623',

  background: '#F5F6FA',
  surface: '#FFFFFF',
  border: '#E1E4ED',

  text: '#141826',
  textMuted: '#5E6478',
  textOnPrimary: '#FFFFFF',

  success: '#1E9E5A',
  error: '#D93B3B',
  favourite: '#E0245E',
} as const;

export type ColorName = keyof typeof colors;
