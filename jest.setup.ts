// AsyncStorage is a native module, which doesn't exist in Jest. Use the
// in-memory mock that the library ships for tests.
jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);
