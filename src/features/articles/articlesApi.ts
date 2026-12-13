import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import { NEWS_API_URL, PAGE_SIZE } from '../../config/api';
import type { Article, ArticlesPage } from './types';

export const articlesApi = createApi({
  reducerPath: 'articlesApi',
  baseQuery: fetchBaseQuery({ baseUrl: NEWS_API_URL }),
  endpoints: (builder) => ({
    // The article list, loaded one page at a time. The "page param" is the
    // offset: 0 for the first page, then 10, 20, ... (PAGE_SIZE per page).
    getArticles: builder.infiniteQuery<ArticlesPage, void, number>({
      infiniteQueryOptions: {
        initialPageParam: 0,
        // No `next` link means this was the last page, so stop.
        getNextPageParam: (lastPage, _allPages, lastOffset) =>
          lastPage.next ? lastOffset + PAGE_SIZE : undefined,
        // Pull-to-refresh / Retry start again from the first page, instead of
        // re-downloading every page the user had scrolled through.
        refetchCachedPages: false,
      },
      query: ({ pageParam }) => ({
        url: '/articles/',
        params: { limit: PAGE_SIZE, offset: pageParam },
      }),
    }),

    // One article, for the details screen (which only receives the id).
    getArticleById: builder.query<Article, number>({
      query: (id) => `/articles/${id}/`,
    }),
  }),
});

export const { useGetArticlesInfiniteQuery, useGetArticleByIdQuery } = articlesApi;
