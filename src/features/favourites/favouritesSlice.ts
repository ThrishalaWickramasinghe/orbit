import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { toArticle, type Article } from '../articles/types';
import { favouritesStorage } from './favouritesStorage';

type FavouritesState = {
  // Newest first. Whole articles are kept (not just ids) so the Favourites
  // tab can show them without calling the API again.
  items: Article[];
  // False until the saved favourites have been read at start-up.
  loaded: boolean;
};

const initialState: FavouritesState = {
  items: [],
  loaded: false,
};

export const loadFavourites = createAsyncThunk('favourites/load', () => favouritesStorage.load());

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState,
  reducers: {
    // Adds the article if it isn't a favourite yet, otherwise removes it.
    toggleFavourite: {
      reducer(state, action: PayloadAction<Article>) {
        const index = state.items.findIndex((article) => article.id === action.payload.id);
        if (index === -1) {
          state.items.unshift(action.payload);
        } else {
          state.items.splice(index, 1);
        }
      },
      prepare(article: Article) {
        return { payload: toArticle(article) };
      },
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadFavourites.fulfilled, (state, action) => {
        state.items = action.payload;
        state.loaded = true;
      })
      .addCase(loadFavourites.rejected, (state) => {
        // Reading storage failed: start with no favourites rather than block the app.
        state.loaded = true;
      });
  },
});

export const { toggleFavourite } = favouritesSlice.actions;
export default favouritesSlice.reducer;

type StateWithFavourites = { favourites: FavouritesState };
export const selectFavourites = (state: StateWithFavourites) => state.favourites.items;
export const selectFavouritesLoaded = (state: StateWithFavourites) => state.favourites.loaded;
export const selectIsFavourite = (state: StateWithFavourites, id: number) =>
  state.favourites.items.some((article) => article.id === id);
