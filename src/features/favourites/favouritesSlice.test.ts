import type { Article } from '../articles/types';
import favouritesReducer, {
  loadFavourites,
  selectIsFavourite,
  toggleFavourite,
} from './favouritesSlice';

function makeArticle(id: number): Article {
  return {
    id,
    title: `Article ${id}`,
    url: `https://example.com/${id}`,
    image_url: '',
    news_site: 'Test News',
    summary: 'Summary',
    published_at: '2026-12-13T00:00:00Z',
    authors: [],
    featured: false,
  };
}

const initialState = favouritesReducer(undefined, { type: 'init' });

describe('favouritesSlice', () => {
  it('starts empty and not yet loaded', () => {
    expect(initialState).toEqual({ items: [], loaded: false });
  });

  it('adds an article, newest first', () => {
    let state = favouritesReducer(initialState, toggleFavourite(makeArticle(1)));
    state = favouritesReducer(state, toggleFavourite(makeArticle(2)));
    expect(state.items.map((article) => article.id)).toEqual([2, 1]);
    expect(selectIsFavourite({ favourites: state }, 1)).toBe(true);
  });

  it('removes an article when toggled again', () => {
    let state = favouritesReducer(initialState, toggleFavourite(makeArticle(1)));
    state = favouritesReducer(state, toggleFavourite(makeArticle(1)));
    expect(state.items).toEqual([]);
    expect(selectIsFavourite({ favourites: state }, 1)).toBe(false);
  });

  it('stores only the fields the app uses', () => {
    const fromApi = { ...makeArticle(1), launches: [{ id: 'x' }], updated_at: 'today' };
    const state = favouritesReducer(initialState, toggleFavourite(fromApi));
    expect(state.items[0]).toEqual(makeArticle(1));
  });

  it('replaces the list with the saved favourites on start-up', () => {
    const saved = [makeArticle(5), makeArticle(3)];
    const state = favouritesReducer(initialState, loadFavourites.fulfilled(saved, 'requestId'));
    expect(state).toEqual({ items: saved, loaded: true });
  });
});
