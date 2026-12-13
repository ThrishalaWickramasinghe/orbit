import { DefaultTheme, NavigationContainer, type Theme } from '@react-navigation/native';
import { useEffect } from 'react';

import { LoadingView } from '../components/LoadingView';
import { restoreSession, selectAuthStatus } from '../features/auth/authSlice';
import { loadFavourites, selectFavouritesLoaded } from '../features/favourites/favouritesSlice';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { colors } from '../theme';
import { AuthNavigator } from './AuthNavigator';
import { MainTabs } from './MainTabs';

const navigationTheme: Theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.primary,
    background: colors.background,
    card: colors.surface,
    text: colors.text,
    border: colors.border,
  },
};

// Signed out → auth screens only. Signed in → the tabs.
// Because the two flows are separate, the back button can never take a
// signed-in user back to the login screen (or the other way round).
export function RootNavigator() {
  const dispatch = useAppDispatch();
  const status = useAppSelector(selectAuthStatus);
  const favouritesLoaded = useAppSelector(selectFavouritesLoaded);

  // On launch, check for a saved token so the user stays signed in, and read
  // the saved favourites.
  useEffect(() => {
    dispatch(restoreSession());
    dispatch(loadFavourites());
  }, [dispatch]);

  // Wait for both, so a favourite can't be toggled (and saved) before the
  // saved list has been read, which would overwrite it.
  if (status === 'restoring' || !favouritesLoaded) {
    return <LoadingView message="Starting ORBIT…" />;
  }

  return (
    <NavigationContainer theme={navigationTheme}>
      {status === 'signedIn' ? <MainTabs /> : <AuthNavigator />}
    </NavigationContainer>
  );
}
