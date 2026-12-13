import { StyleSheet } from 'react-native';

import { selectThemeMode } from '../features/settings/settingsSlice';
import { useAppSelector } from '../store/hooks';
import { palettes, type ThemeColors } from './colors';

// The current theme: its colours, and whether it's dark.
export function useTheme() {
  const mode = useAppSelector(selectThemeMode);
  return { mode, isDark: mode === 'dark', colors: palettes[mode] };
}

// Creates a hook that returns styles for the current theme.
//
//   const useStyles = makeStyles((colors) => ({ box: { backgroundColor: colors.surface } }));
//   ...inside the component: const styles = useStyles();
//
// Each theme's styles are created once and cached, so switching theme doesn't
// rebuild them on every render.
type StyleDefinitions = Parameters<typeof StyleSheet.create>[0];

export function makeStyles<T extends StyleDefinitions>(factory: (colors: ThemeColors) => T) {
  const cache = new Map<ThemeColors, Readonly<T>>();

  return function useStyles(): Readonly<T> {
    const { colors } = useTheme();
    let styles = cache.get(colors);
    if (!styles) {
      styles = StyleSheet.create(factory(colors));
      cache.set(colors, styles);
    }
    return styles;
  };
}
