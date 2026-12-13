import { Feather } from '@expo/vector-icons';
import { useState } from 'react';
import { Image, Pressable, ScrollView, Switch, Text, View } from 'react-native';

import { Button } from '../../../components/Button';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { makeStyles, MIN_TOUCH_TARGET, radius, spacing, typography, useTheme } from '../../../theme';
import { logOut, selectCurrentUser } from '../../auth/authSlice';
import { selectFavourites } from '../../favourites/favouritesSlice';
import { setThemeMode } from '../../settings/settingsSlice';

const AVATAR_SIZE = 96;

export function ProfileScreen() {
  const { colors, isDark } = useTheme();
  const styles = useStyles();
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectCurrentUser);
  const favouriteCount = useAppSelector(selectFavourites).length;
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogOut = async () => {
    setIsLoggingOut(true);
    // Clears the token from secure storage; RootNavigator then shows Login.
    await dispatch(logOut());
  };

  // Saved by the settings listener, so the choice is kept after a restart.
  const setDarkMode = (enabled: boolean) => {
    dispatch(setThemeMode(enabled ? 'dark' : 'light'));
  };

  if (!user) {
    return null;
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      {/* Who is signed in */}
      <View style={[styles.card, styles.profileCard]}>
        {user.image ? (
          <Image
            source={{ uri: user.image }}
            style={styles.avatar}
            accessibilityLabel={`${user.firstName}'s profile picture`}
          />
        ) : (
          <View style={[styles.avatar, styles.avatarFallback]}>
            <Feather name="user" size={40} color={colors.textMuted} />
          </View>
        )}
        <Text style={styles.name}>
          {user.firstName} {user.lastName}
        </Text>
        <Text style={styles.muted}>@{user.username}</Text>
        <Text style={styles.muted}>{user.email}</Text>

        <View style={styles.stat}>
          <Feather name="heart" size={16} color={colors.favourite} />
          <Text style={styles.statText}>
            {favouriteCount} saved {favouriteCount === 1 ? 'article' : 'articles'}
          </Text>
        </View>
      </View>

      {/* Settings */}
      <Text style={styles.sectionTitle}>Appearance</Text>
      <View style={styles.card}>
        <Pressable
          onPress={() => setDarkMode(!isDark)}
          style={styles.row}
          accessibilityRole="switch"
          accessibilityLabel="Dark mode"
          accessibilityState={{ checked: isDark }}
        >
          <View style={styles.rowIcon}>
            <Feather name={isDark ? 'moon' : 'sun'} size={20} color={colors.primary} />
          </View>
          <View style={styles.rowText}>
            <Text style={styles.rowTitle}>Dark mode</Text>
            <Text style={styles.muted}>Easier on the eyes at night</Text>
          </View>
          <Switch
            value={isDark}
            onValueChange={setDarkMode}
            trackColor={{ false: colors.border, true: colors.primary }}
            thumbColor={colors.surface}
            // The row already announces itself as a switch to screen readers.
            importantForAccessibility="no-hide-descendants"
            accessibilityElementsHidden
          />
        </Pressable>
      </View>

      <Button
        title="Log out"
        variant="secondary"
        icon="log-out"
        onPress={handleLogOut}
        loading={isLoggingOut}
      />
    </ScrollView>
  );
}

const useStyles = makeStyles((colors) => ({
  screen: {
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.xl,
    gap: spacing.lg,
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
  },
  card: {
    padding: spacing.lg,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  profileCard: {
    alignItems: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.xl,
  },
  avatar: {
    width: AVATAR_SIZE,
    height: AVATAR_SIZE,
    borderRadius: AVATAR_SIZE / 2,
    marginBottom: spacing.md,
    backgroundColor: colors.background,
  },
  avatarFallback: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {
    ...typography.heading,
    color: colors.text,
  },
  muted: {
    ...typography.caption,
    color: colors.textMuted,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.pill,
    backgroundColor: colors.background,
  },
  statText: {
    ...typography.caption,
    fontWeight: '600',
    color: colors.text,
  },
  sectionTitle: {
    ...typography.caption,
    fontWeight: '700',
    color: colors.textMuted,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginTop: spacing.sm,
    marginLeft: spacing.xs,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    minHeight: MIN_TOUCH_TARGET,
  },
  rowIcon: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
  rowText: {
    flex: 1,
    gap: 2,
  },
  rowTitle: {
    ...typography.body,
    fontWeight: '600',
    color: colors.text,
  },
}));
