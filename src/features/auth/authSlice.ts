import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { AuthUser } from './types';

type AuthState = {
  token: string | null;
  user: AuthUser | null;
};

const initialState: AuthState = {
  token: null,
  user: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    signedIn(state, action: PayloadAction<{ token: string; user: AuthUser }>) {
      state.token = action.payload.token;
      state.user = action.payload.user;
    },
    signedOut() {
      return initialState;
    },
  },
});

export const { signedIn, signedOut } = authSlice.actions;
export default authSlice.reducer;

// Selectors take the whole store state, so screens never depend on its shape.
type StateWithAuth = { auth: AuthState };
export const selectIsSignedIn = (state: StateWithAuth) => state.auth.token !== null;
export const selectCurrentUser = (state: StateWithAuth) => state.auth.user;
