import AsyncStorage from '@react-native-async-storage/async-storage';

import type { ThemeMode } from '../../theme/colors';

const THEME_MODE_KEY = 'orbit.themeMode';

export const settingsStorage = {
  // Returns null if nothing valid is saved, so the app uses its default.
  async loadThemeMode(): Promise<ThemeMode | null> {
    const value = await AsyncStorage.getItem(THEME_MODE_KEY);
    return value === 'light' || value === 'dark' ? value : null;
  },

  saveThemeMode(mode: ThemeMode): Promise<void> {
    return AsyncStorage.setItem(THEME_MODE_KEY, mode);
  },
};
