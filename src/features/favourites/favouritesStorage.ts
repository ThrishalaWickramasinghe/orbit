import AsyncStorage from '@react-native-async-storage/async-storage';

import type { Article } from '../articles/types';

// Favourites aren't secret, so plain AsyncStorage is fine here (unlike the
// auth token, which goes in SecureStore).
const FAVOURITES_KEY = 'orbit.favourites';

function isArticle(value: unknown): value is Article {
  return (
    typeof value === 'object' &&
    value !== null &&
    typeof (value as Article).id === 'number' &&
    typeof (value as Article).title === 'string'
  );
}

export const favouritesStorage = {
  // Returns [] if nothing is saved or the saved data is broken, so a bad
  // value can never crash the app on start-up.
  async load(): Promise<Article[]> {
    const raw = await AsyncStorage.getItem(FAVOURITES_KEY);
    if (!raw) {
      return [];
    }
    try {
      const parsed: unknown = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter(isArticle) : [];
    } catch {
      return [];
    }
  },

  save(articles: Article[]): Promise<void> {
    return AsyncStorage.setItem(FAVOURITES_KEY, JSON.stringify(articles));
  },
};
