import { DarkTheme, DefaultTheme, NavigationContainer, type Theme } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useMemo } from 'react';

import { LoadingView } from '../components/LoadingView';
import { restoreSession, selectAuthStatus } from '../features/auth/authSlice';
import { loadFavourites, selectFavouritesLoaded } from '../features/favourites/favouritesSlice';
import { loadSettings, selectSettingsLoaded } from '../features/settings/settingsSlice';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { useTheme } from '../theme';
import { AuthNavigator } from './AuthNavigator';
import { MainTabs } from './MainTabs';

// Signed out → auth screens only. Signed in → the tabs.
// Because the two flows are separate, the back button can never take a
// signed-in user back to the login screen (or the other way round).
export function RootNavigator() {
  const dispatch = useAppDispatch();
  const status = useAppSelector(selectAuthStatus);
  const favouritesLoaded = useAppSelector(selectFavouritesLoaded);
  const settingsLoaded = useAppSelector(selectSettingsLoaded);
  const { colors, isDark } = useTheme();

  // Headers, tab bar and screen backgrounds follow the app theme.
  const navigationTheme = useMemo<Theme>(() => {
    const base = isDark ? DarkTheme : DefaultTheme;
    return {
      ...base,
      colors: {
        ...base.colors,
        primary: colors.primary,
        background: colors.background,
        card: colors.surface,
        text: colors.text,
        border: colors.border,
      },
    };
  }, [colors, isDark]);

  // On launch: check for a saved token so the user stays signed in, and read
  // the saved favourites and theme setting.
  useEffect(() => {
    dispatch(restoreSession());
    dispatch(loadFavourites());
    dispatch(loadSettings());
  }, [dispatch]);

  // Light status bar text on the dark theme, dark text on the light theme.
  const statusBar = <StatusBar style={isDark ? 'light' : 'dark'} />;

  // Wait for everything, so a favourite can't be toggled (and saved) before
  // the saved list has been read, which would overwrite it.
  if (status === 'restoring' || !favouritesLoaded || !settingsLoaded) {
    return (
      <>
        <LoadingView message="Starting ORBIT…" />
        {statusBar}
      </>
    );
  }

  return (
    <NavigationContainer theme={navigationTheme}>
      {status === 'signedIn' ? <MainTabs /> : <AuthNavigator />}
      {statusBar}
    </NavigationContainer>
  );
}
