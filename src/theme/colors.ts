// All app colours live here. Screens and components get them from the theme
// (useTheme / makeStyles), never as hard-coded hex values, so the whole app
// switches between light and dark together.

export type ThemeMode = 'light' | 'dark';

export type ThemeColors = {
  primary: string;
  accent: string;
  background: string;
  surface: string;
  border: string;
  text: string;
  textMuted: string;
  textOnPrimary: string;
  success: string;
  error: string;
  favourite: string;
  onFavourite: string;
};

export const lightColors: ThemeColors = {
  primary: '#3B4CCA',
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
  onFavourite: '#FFFFFF',
};

// "Deep space" palette. The primary colour is lighter than in light mode and
// paired with dark text, so buttons keep good contrast on a dark background.
export const darkColors: ThemeColors = {
  primary: '#8B97FF',
  accent: '#FFB547',
  background: '#0B0E1A',
  surface: '#161B2E',
  border: '#272E4A',
  text: '#E8EAF6',
  textMuted: '#9AA1BD',
  textOnPrimary: '#0B0E1A',
  success: '#3DDC84',
  error: '#FF6B6B',
  favourite: '#FF4D85',
  onFavourite: '#FFFFFF',
};

export const palettes: Record<ThemeMode, ThemeColors> = {
  light: lightColors,
  dark: darkColors,
};

// Fixed brand colours for the ORBIT logo, the same in both themes.
export const brandColors = {
  space: '#1B2470',
  planet: '#F5F6FA',
  ring: '#F5A623',
} as const;
