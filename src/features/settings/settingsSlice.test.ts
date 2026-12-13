import AsyncStorage from '@react-native-async-storage/async-storage';
import { configureStore } from '@reduxjs/toolkit';

import { settingsListener } from './settingsListener';
import settingsReducer, {
  loadSettings,
  selectSettingsLoaded,
  selectThemeMode,
  setThemeMode,
} from './settingsSlice';

// A fresh store, like the app has after each launch.
function makeStore() {
  return configureStore({
    reducer: { settings: settingsReducer },
    middleware: (getDefault) => getDefault().prepend(settingsListener.middleware),
  });
}

// Lets the listener's async save finish.
const flush = () => new Promise<void>((resolve) => setImmediate(() => resolve()));

describe('settings (theme)', () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  it('starts in dark mode by default', async () => {
    const store = makeStore();
    await store.dispatch(loadSettings());

    expect(selectThemeMode(store.getState())).toBe('dark');
    expect(selectSettingsLoaded(store.getState())).toBe(true);
  });

  it('switches between light and dark', () => {
    const store = makeStore();

    store.dispatch(setThemeMode('light'));
    expect(selectThemeMode(store.getState())).toBe('light');

    store.dispatch(setThemeMode('dark'));
    expect(selectThemeMode(store.getState())).toBe('dark');
  });

  it('remembers the chosen theme after a restart', async () => {
    const first = makeStore();
    first.dispatch(setThemeMode('light'));
    await flush();

    // "Restart": a new store reads the saved setting.
    const second = makeStore();
    await second.dispatch(loadSettings());

    expect(selectThemeMode(second.getState())).toBe('light');
  });

  it('ignores an invalid saved value and keeps dark mode', async () => {
    await AsyncStorage.setItem('orbit.themeMode', 'purple');

    const store = makeStore();
    await store.dispatch(loadSettings());

    expect(selectThemeMode(store.getState())).toBe('dark');
  });
});
