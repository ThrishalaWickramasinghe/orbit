import { createListenerMiddleware } from '@reduxjs/toolkit';

import { favouritesStorage } from './favouritesStorage';
import { selectFavourites, toggleFavourite } from './favouritesSlice';

// Saves favourites to AsyncStorage every time they change. This keeps the
// reducer pure (no storage calls inside it) and the screens unaware of storage.
export const favouritesListener = createListenerMiddleware();

favouritesListener.startListening({
  actionCreator: toggleFavourite,
  effect: async (_action, listenerApi) => {
    const favourites = selectFavourites(
      listenerApi.getState() as Parameters<typeof selectFavourites>[0],
    );
    try {
      await favouritesStorage.save(favourites);
    } catch (error) {
      console.warn('Could not save favourites', error);
    }
  },
});
