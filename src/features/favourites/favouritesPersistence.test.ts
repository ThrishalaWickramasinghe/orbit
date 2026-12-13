import AsyncStorage from '@react-native-async-storage/async-storage';
import { configureStore } from '@reduxjs/toolkit';

import type { Article } from '../articles/types';
import { favouritesListener } from './favouritesListener';
import favouritesReducer, { loadFavourites, toggleFavourite } from './favouritesSlice';
import { favouritesStorage } from './favouritesStorage';

const article: Article = {
  id: 42,
  title: 'Starship launch',
  url: 'https://example.com/42',
  image_url: '',
  news_site: 'Test News',
  summary: 'Summary',
  published_at: '2026-12-13T00:00:00Z',
  authors: [{ name: 'Ada' }],
  featured: false,
};

function makeStore() {
  return configureStore({
    reducer: { favourites: favouritesReducer },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().prepend(favouritesListener.middleware),
    enhancers: (getDefaultEnhancers) => getDefaultEnhancers({ autoBatch: { type: 'tick' } }),
  });
}

// Lets the listener's async save finish.
const flush = () => new Promise((resolve) => setTimeout(resolve, 0));

beforeEach(async () => {
  await AsyncStorage.clear();
});

describe('favourites persistence', () => {
  it('keeps favourites after an app restart', async () => {
    // First "session": favourite an article.
    const firstRun = makeStore();
    await firstRun.dispatch(loadFavourites());
    firstRun.dispatch(toggleFavourite(article));
    await flush();

    // "Restart": a brand-new store reads what was saved.
    const secondRun = makeStore();
    await secondRun.dispatch(loadFavourites());
    expect(secondRun.getState().favourites.items).toEqual([article]);
  });

  it('saves the removal too', async () => {
    const store = makeStore();
    await store.dispatch(loadFavourites());
    store.dispatch(toggleFavourite(article));
    store.dispatch(toggleFavourite(article));
    await flush();

    expect(await favouritesStorage.load()).toEqual([]);
  });

  it('ignores broken saved data instead of crashing', async () => {
    await AsyncStorage.setItem('orbit.favourites', '{not valid json');
    expect(await favouritesStorage.load()).toEqual([]);

    await AsyncStorage.setItem('orbit.favourites', JSON.stringify([article, { foo: 'bar' }]));
    expect(await favouritesStorage.load()).toEqual([article]);
  });
});
