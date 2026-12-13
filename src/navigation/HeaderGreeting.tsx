import { Text } from 'react-native';

import { selectCurrentUser } from '../features/auth/authSlice';
import { useAppSelector } from '../store/hooks';
import { makeStyles, typography } from '../theme';

// Shows the signed-in user's first name in the Home header.
export function HeaderGreeting() {
  const styles = useStyles();
  const user = useAppSelector(selectCurrentUser);

  if (!user) {
    return null;
  }

  return <Text style={styles.text}>Hi, {user.firstName}</Text>;
}

const useStyles = makeStyles((colors) => ({
  text: {
    ...typography.body,
    color: colors.textMuted,
  },
}));
