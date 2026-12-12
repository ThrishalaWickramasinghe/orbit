import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

import { tokenStorage } from '../../services/tokenStorage';
import { getErrorMessage } from '../../utils/getErrorMessage';
import { authApi } from './authApi';
import { toAuthUser, type AuthUser, type LoginRequest } from './types';

type AuthStatus = 'restoring' | 'signedOut' | 'signedIn';

type AuthState = {
  status: AuthStatus;
  token: string | null;
  user: AuthUser | null;
};

type Session = { token: string; user: AuthUser };

const initialState: AuthState = {
  status: 'restoring',
  token: null,
  user: null,
};

// Runs once at app start: if a token was saved, check it with the API and
// load the user, so the user stays signed in after restarting the app.
export const restoreSession = createAsyncThunk<Session | null>(
  'auth/restoreSession',
  async (_, { dispatch }) => {
    const token = await tokenStorage.load();
    if (!token) {
      return null;
    }

    const request = dispatch(authApi.endpoints.getCurrentUser.initiate(token));
    try {
      const user = await request.unwrap();
      return { token, user: toAuthUser(user) };
    } catch (error) {
      // 401 means the token expired or is invalid, so forget it. For other
      // errors (e.g. offline) keep it, so the next launch can try again.
      if (typeof error === 'object' && error !== null && 'status' in error && error.status === 401) {
        await tokenStorage.clear();
      }
      return null;
    } finally {
      request.unsubscribe();
    }
  },
);

export const logIn = createAsyncThunk<Session, LoginRequest, { rejectValue: string }>(
  'auth/logIn',
  async (credentials, { dispatch, rejectWithValue }) => {
    const request = dispatch(authApi.endpoints.login.initiate(credentials));
    try {
      const response = await request.unwrap();
      await tokenStorage.save(response.accessToken);
      return { token: response.accessToken, user: toAuthUser(response) };
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    } finally {
      // Remove the login response (which contains the tokens) from the RTK Query cache.
      request.reset();
    }
  },
);

export const logOut = createAsyncThunk('auth/logOut', async (_, { dispatch }) => {
  await tokenStorage.clear();
  dispatch(authApi.util.resetApiState());
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(restoreSession.fulfilled, (state, action) => {
        if (action.payload) {
          state.status = 'signedIn';
          state.token = action.payload.token;
          state.user = action.payload.user;
        } else {
          state.status = 'signedOut';
        }
      })
      .addCase(restoreSession.rejected, (state) => {
        state.status = 'signedOut';
      })
      .addCase(logIn.fulfilled, (state, action) => {
        state.status = 'signedIn';
        state.token = action.payload.token;
        state.user = action.payload.user;
      })
      .addCase(logOut.fulfilled, () => ({ ...initialState, status: 'signedOut' }));
  },
});

export default authSlice.reducer;

// Selectors take the whole store state, so screens never depend on its shape.
type StateWithAuth = { auth: AuthState };
export const selectAuthStatus = (state: StateWithAuth) => state.auth.status;
export const selectIsSignedIn = (state: StateWithAuth) => state.auth.status === 'signedIn';
export const selectCurrentUser = (state: StateWithAuth) => state.auth.user;
