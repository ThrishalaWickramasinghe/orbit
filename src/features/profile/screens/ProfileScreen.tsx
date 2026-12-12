import { Feather } from '@expo/vector-icons';
import { useState } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

import { Button } from '../../../components/Button';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import { colors, radius, spacing, typography } from '../../../theme';
import { logOut, selectCurrentUser } from '../../auth/authSlice';

const AVATAR_SIZE = 96;

export function ProfileScreen() {
  const dispatch = useAppDispatch();
  const user = useAppSelector(selectCurrentUser);
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogOut = async () => {
    setIsLoggingOut(true);
    // Clears the token from secure storage; RootNavigator then shows Login.
    await dispatch(logOut());
  };

  if (!user) {
    return null;
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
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
        <Text style={styles.detail}>@{user.username}</Text>
        <Text style={styles.detail}>{user.email}</Text>
      </View>

      <Button
        title="Log out"
        variant="secondary"
        icon="log-out"
        onPress={handleLogOut}
        loading={isLoggingOut}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: spacing.xl,
    gap: spacing.xl,
    backgroundColor: colors.background,
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
  },
  card: {
    alignItems: 'center',
    padding: spacing.xl,
    borderRadius: radius.lg,
    backgroundColor: colors.surface,
    gap: spacing.xs,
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
  detail: {
    ...typography.body,
    color: colors.textMuted,
  },
});
