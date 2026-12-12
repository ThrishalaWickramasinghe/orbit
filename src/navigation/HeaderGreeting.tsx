import { StyleSheet, Text } from 'react-native';

import { selectCurrentUser } from '../features/auth/authSlice';
import { useAppSelector } from '../store/hooks';
import { colors, typography } from '../theme';

// Shows the signed-in user's first name in the Home header.
export function HeaderGreeting() {
  const user = useAppSelector(selectCurrentUser);

  if (!user) {
    return null;
  }

  return <Text style={styles.text}>Hi, {user.firstName}</Text>;
}

const styles = StyleSheet.create({
  text: {
    ...typography.body,
    color: colors.textMuted,
  },
});
