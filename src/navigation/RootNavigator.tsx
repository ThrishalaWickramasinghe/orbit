import { DefaultTheme, NavigationContainer, type Theme } from '@react-navigation/native';

import { selectIsSignedIn } from '../features/auth/authSlice';
import { useAppSelector } from '../store/hooks';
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
  const isSignedIn = useAppSelector(selectIsSignedIn);

  return (
    <NavigationContainer theme={navigationTheme}>
      {isSignedIn ? <MainTabs /> : <AuthNavigator />}
    </NavigationContainer>
  );
}
