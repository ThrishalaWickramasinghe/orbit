import { createListenerMiddleware } from '@reduxjs/toolkit';

import { setThemeMode } from './settingsSlice';
import { settingsStorage } from './settingsStorage';

// Saves the theme choice whenever it changes, so it's remembered after a restart.
export const settingsListener = createListenerMiddleware();

settingsListener.startListening({
  actionCreator: setThemeMode,
  effect: async (action) => {
    try {
      await settingsStorage.saveThemeMode(action.payload);
    } catch (error) {
      console.warn('Could not save the theme setting', error);
    }
  },
});
