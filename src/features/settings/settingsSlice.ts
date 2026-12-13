import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { ThemeMode } from '../../theme/colors';
import { settingsStorage } from './settingsStorage';

type SettingsState = {
  themeMode: ThemeMode;
  // False until the saved setting has been read at start-up.
  loaded: boolean;
};

const initialState: SettingsState = {
  // The app is dark by default; the user can switch to light on the Profile tab.
  themeMode: 'dark',
  loaded: false,
};

export const loadSettings = createAsyncThunk('settings/load', () => settingsStorage.loadThemeMode());

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setThemeMode(state, action: PayloadAction<ThemeMode>) {
      state.themeMode = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadSettings.fulfilled, (state, action) => {
        // null means nothing was saved yet, so keep the default (dark).
        if (action.payload) {
          state.themeMode = action.payload;
        }
        state.loaded = true;
      })
      .addCase(loadSettings.rejected, (state) => {
        state.loaded = true;
      });
  },
});

export const { setThemeMode } = settingsSlice.actions;
export default settingsSlice.reducer;

type StateWithSettings = { settings: SettingsState };
export const selectThemeMode = (state: StateWithSettings) => state.settings.themeMode;
export const selectSettingsLoaded = (state: StateWithSettings) => state.settings.loaded;
