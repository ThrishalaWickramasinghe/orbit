const DEFAULT_MESSAGE = 'Something went wrong. Please try again.';
const NETWORK_MESSAGE = 'No internet connection. Check your network and try again.';

function hasStringProp<K extends string>(value: unknown, key: K): value is Record<K, string> {
  return (
    typeof value === 'object' &&
    value !== null &&
    key in value &&
    typeof (value as Record<K, unknown>)[key] === 'string'
  );
}

// Turns any error (an RTK Query error, a thrown Error, a plain string) into a
// message that can be shown to the user.
export function getErrorMessage(error: unknown, fallback = DEFAULT_MESSAGE): string {
  if (typeof error === 'string' && error.length > 0) {
    return error;
  }

  if (typeof error === 'object' && error !== null && 'status' in error) {
    // RTK Query error: { status, data } or { status: 'FETCH_ERROR', error }
    if (error.status === 'FETCH_ERROR') {
      return NETWORK_MESSAGE;
    }
    if ('data' in error && hasStringProp(error.data, 'message')) {
      return error.data.message;
    }
    return fallback;
  }

  if (hasStringProp(error, 'message') && error.message.length > 0) {
    return error.message;
  }

  return fallback;
}
