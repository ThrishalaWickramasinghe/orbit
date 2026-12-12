import type { NavigatorScreenParams } from '@react-navigation/native';

// Screens shown before the user signs in.
export type AuthStackParamList = {
  Login: undefined;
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
