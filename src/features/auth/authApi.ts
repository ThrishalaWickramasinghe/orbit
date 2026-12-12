import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

import { AUTH_API_URL } from '../../config/api';
import type { AuthUser, LoginRequest, LoginResponse, RegisterRequest } from './types';

// How long a DummyJSON access token stays valid (7 days).
const SESSION_MINUTES = 60 * 24 * 7;

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({ baseUrl: AUTH_API_URL }),
  endpoints: (builder) => ({
    login: builder.mutation<LoginResponse, LoginRequest>({
      query: (credentials) => ({
        url: '/auth/login',
        method: 'POST',
        body: { ...credentials, expiresInMins: SESSION_MINUTES },
      }),
    }),

    // DummyJSON only simulates this: it returns the new user but doesn't save it.
    register: builder.mutation<AuthUser, RegisterRequest>({
      query: (newUser) => ({
        url: '/users/add',
        method: 'POST',
        body: newUser,
      }),
    }),

    // Takes the token as its argument because it runs at start-up,
    // before the token has been put into the Redux state.
    getCurrentUser: builder.query<AuthUser, string>({
      query: (token) => ({
        url: '/auth/me',
        headers: { Authorization: `Bearer ${token}` },
      }),
    }),
  }),
});

export const { useRegisterMutation } = authApi;
