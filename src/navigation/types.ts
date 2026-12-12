import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { CompositeScreenProps, NavigatorScreenParams } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

// Screens shown before the user signs in.
export type AuthStackParamList = {
  // After registering, Login receives the new username to show a success message.
  Login: { registeredUsername?: string } | undefined;
  Register: undefined;
};

// Home tab: the article list, then the details screen.
// Details receives only the article id, never the whole object.
export type HomeStackParamList = {
  Articles: undefined;
  ArticleDetails: { id: number };
};

// Bottom tabs shown after sign-in.
export type MainTabParamList = {
  HomeTab: NavigatorScreenParams<HomeStackParamList>;
  Favourites: undefined;
  Profile: undefined;
};

// Props types for each screen, so `navigation` and `route.params` are typed.
export type AuthScreenProps<T extends keyof AuthStackParamList> = NativeStackScreenProps<
  AuthStackParamList,
  T
>;

export type MainTabScreenProps<T extends keyof MainTabParamList> = BottomTabScreenProps<
  MainTabParamList,
  T
>;

// Home stack screens can also navigate to other tabs, so their navigation
// prop combines the stack and the tab navigator.
export type HomeStackScreenProps<T extends keyof HomeStackParamList> = CompositeScreenProps<
  NativeStackScreenProps<HomeStackParamList, T>,
  BottomTabScreenProps<MainTabParamList>
>;
