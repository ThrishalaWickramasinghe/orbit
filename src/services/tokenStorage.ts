import * as SecureStore from 'expo-secure-store';

// The auth token is kept in the platform's secure storage (iOS Keychain /
// Android Keystore), never in AsyncStorage, which is not encrypted.
const TOKEN_KEY = 'orbit.authToken';

export const tokenStorage = {
  save: (token: string) => SecureStore.setItemAsync(TOKEN_KEY, token),
  load: () => SecureStore.getItemAsync(TOKEN_KEY),
  clear: () => SecureStore.deleteItemAsync(TOKEN_KEY),
};
