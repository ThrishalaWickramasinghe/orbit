import authReducer, { logIn, logOut, restoreSession, selectIsSignedIn } from './authSlice';
import type { AuthUser } from './types';

const user: AuthUser = {
  id: 1,
  username: 'emilys',
  firstName: 'Emily',
  lastName: 'Johnson',
  email: 'emily@example.com',
  image: '',
};

const initialState = authReducer(undefined, { type: 'init' });

describe('authSlice reducer', () => {
  it('starts in the "restoring" state while the saved token is checked', () => {
    expect(initialState).toEqual({ status: 'restoring', token: null, user: null });
  });

  it('signs the user in after a successful login', () => {
    const state = authReducer(
      initialState,
      logIn.fulfilled({ token: 'abc', user }, 'requestId', {
        username: 'emilys',
        password: 'emilyspass',
      }),
    );
    expect(state).toEqual({ status: 'signedIn', token: 'abc', user });
    expect(selectIsSignedIn({ auth: state })).toBe(true);
  });

  it('is signed out when there is no saved session', () => {
    const state = authReducer(initialState, restoreSession.fulfilled(null, 'requestId'));
    expect(state.status).toBe('signedOut');
    expect(selectIsSignedIn({ auth: state })).toBe(false);
  });

  it('clears the token and user on logout', () => {
    const signedIn = { status: 'signedIn' as const, token: 'abc', user };
    const state = authReducer(signedIn, logOut.fulfilled(undefined, 'requestId'));
    expect(state).toEqual({ status: 'signedOut', token: null, user: null });
  });
});
