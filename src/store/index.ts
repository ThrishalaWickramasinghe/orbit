import { configureStore } from '@reduxjs/toolkit';

import { articlesApi } from '../features/articles/articlesApi';
import { authApi } from '../features/auth/authApi';
import authReducer from '../features/auth/authSlice';
import { favouritesListener } from '../features/favourites/favouritesListener';
import favouritesReducer from '../features/favourites/favouritesSlice';
import { settingsListener } from '../features/settings/settingsListener';
import settingsReducer from '../features/settings/settingsSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    favourites: favouritesReducer,
    settings: settingsReducer,
    [authApi.reducerPath]: authApi.reducer,
    [articlesApi.reducerPath]: articlesApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .prepend(favouritesListener.middleware, settingsListener.middleware)
      .concat(authApi.middleware, articlesApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
