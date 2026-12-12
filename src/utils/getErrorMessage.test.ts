import { getErrorMessage } from './getErrorMessage';

describe('getErrorMessage', () => {
  it('uses the message the API sent back', () => {
    const apiError = { status: 400, data: { message: 'Invalid credentials' } };
    expect(getErrorMessage(apiError)).toBe('Invalid credentials');
  });

  it('explains a network failure in plain words', () => {
    const networkError = { status: 'FETCH_ERROR', error: 'TypeError: Network request failed' };
    expect(getErrorMessage(networkError)).toBe(
      'No internet connection. Check your network and try again.',
    );
  });

  it('returns plain strings as they are (e.g. a rejected thunk value)', () => {
    expect(getErrorMessage('Token expired')).toBe('Token expired');
  });

  it('reads the message of a thrown Error', () => {
    expect(getErrorMessage(new Error('Boom'))).toBe('Boom');
  });

  it('falls back to a generic message for anything else', () => {
    expect(getErrorMessage({ status: 500, data: null })).toBe(
      'Something went wrong. Please try again.',
    );
    expect(getErrorMessage(undefined, 'Custom fallback')).toBe('Custom fallback');
  });
});
