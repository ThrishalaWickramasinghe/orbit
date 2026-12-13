import { configureStore } from '@reduxjs/toolkit';

import { articlesApi } from './articlesApi';
import type { Article, ArticlesPage } from './types';

// A fake API with 25 articles, so there are pages at offset 0, 10 and 20.
const TOTAL_ARTICLES = 25;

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

function fakePage(offset: number, limit: number): ArticlesPage {
  const end = Math.min(offset + limit, TOTAL_ARTICLES);
  const results = [];
  for (let id = offset + 1; id <= end; id++) {
    results.push(makeArticle(id));
  }
  return {
    count: TOTAL_ARTICLES,
    next: end < TOTAL_ARTICLES ? `next?offset=${end}` : null,
    previous: null,
    results,
  };
}

// Offsets the app asked the API for, in order.
let requestedOffsets: number[] = [];

beforeEach(() => {
  requestedOffsets = [];
  globalThis.fetch = jest.fn(async (input: RequestInfo | URL) => {
    const url = new URL(input instanceof Request ? input.url : String(input));
    const offset = Number(url.searchParams.get('offset'));
    const limit = Number(url.searchParams.get('limit'));
    requestedOffsets.push(offset);
    return new Response(JSON.stringify(fakePage(offset, limit)), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }) as typeof fetch;
});

let store: ReturnType<typeof makeStore>;

function makeStore() {
  return configureStore({
    reducer: { [articlesApi.reducerPath]: articlesApi.reducer },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(articlesApi.middleware),
    // Batch with microtasks instead of requestAnimationFrame: in Jest, React
    // Native fakes requestAnimationFrame with a timer that outlives the test.
    enhancers: (getDefaultEnhancers) => getDefaultEnhancers({ autoBatch: { type: 'tick' } }),
  });
}

// Clear the cache (and its clean-up timers) so nothing keeps running after a test.
afterEach(() => {
  store.dispatch(articlesApi.util.resetApiState());
});

describe('articlesApi.getArticles (infinite scroll)', () => {
  it('loads pages by offset and stops after the last page', async () => {
    store = makeStore();
    const select = articlesApi.endpoints.getArticles.select();

    const subscription = store.dispatch(articlesApi.endpoints.getArticles.initiate());
    await subscription;
    expect(select(store.getState()).data?.pages).toHaveLength(1);
    expect(select(store.getState()).hasNextPage).toBe(true);

    // Same call FlatList's onEndReached makes through fetchNextPage().
    const loadNext = () =>
      store.dispatch(
        articlesApi.endpoints.getArticles.initiate(undefined, { direction: 'forward' }),
      );
    await loadNext();
    await loadNext();

    const state = select(store.getState());
    expect(requestedOffsets).toEqual([0, 10, 20]);
    expect(state.data?.pages.flatMap((page) => page.results)).toHaveLength(TOTAL_ARTICLES);
    // Page 3 has no `next` link, so there is nothing more to load.
    expect(state.hasNextPage).toBe(false);

    subscription.unsubscribe();
  });

  it('starts again from the first page when refreshed', async () => {
    store = makeStore();
    const select = articlesApi.endpoints.getArticles.select();

    const subscription = store.dispatch(articlesApi.endpoints.getArticles.initiate());
    await subscription;
    await store.dispatch(
      articlesApi.endpoints.getArticles.initiate(undefined, { direction: 'forward' }),
    );
    expect(select(store.getState()).data?.pages).toHaveLength(2);

    // Pull-to-refresh
    requestedOffsets = [];
    await subscription.refetch();

    expect(requestedOffsets).toEqual([0]);
    expect(select(store.getState()).data?.pages).toHaveLength(1);

    subscription.unsubscribe();
  });
});
