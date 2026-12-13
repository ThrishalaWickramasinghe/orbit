import { ActivityIndicator, Text, View } from 'react-native';

import { makeStyles, spacing, typography, useTheme } from '../theme';

type Props = {
  message?: string;
};

// Full-screen spinner for loading states.
export function LoadingView({ message }: Props) {
  const { colors } = useTheme();
  const styles = useStyles();
  return (
    <View style={styles.container} accessibilityRole="progressbar" accessibilityLabel={message}>
      <ActivityIndicator size="large" color={colors.primary} />
      {message ? <Text style={styles.message}>{message}</Text> : null}
    </View>
  );
}

const useStyles = makeStyles((colors) => ({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
    padding: spacing.xl,
  },
  message: {
    ...typography.body,
    color: colors.textMuted,
    marginTop: spacing.md,
  },
}));
