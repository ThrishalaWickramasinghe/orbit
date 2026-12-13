import { Feather } from '@expo/vector-icons';
import { ActivityIndicator, Text, View } from 'react-native';

import { Button } from '../../../components/Button';
import { makeStyles, spacing, typography, useTheme } from '../../../theme';

type Props = {
  isLoadingMore: boolean;
  hasError: boolean;
  isEnd: boolean;
  onRetry: () => void;
};

// Shown under the last article: a "loading more" spinner, an error with a
// retry button if the next page failed, or a note that there's nothing more.
export function ListFooter({ isLoadingMore, hasError, isEnd, onRetry }: Props) {
  const { colors } = useTheme();
  const styles = useStyles();
  if (isLoadingMore) {
    return (
      <View style={styles.row} accessibilityRole="progressbar" accessibilityLabel="Loading more articles">
        <ActivityIndicator color={colors.primary} />
        <Text style={styles.text}>Loading more articles…</Text>
      </View>
    );
  }

  if (hasError) {
    return (
      <View style={styles.errorBox}>
        <Text style={[styles.text, styles.errorText]}>Couldn&apos;t load more articles.</Text>
        <Button title="Try again" icon="refresh-cw" variant="secondary" onPress={onRetry} />
      </View>
    );
  }

  if (isEnd) {
    return (
      <View style={styles.row}>
        <Feather name="check-circle" size={16} color={colors.textMuted} />
        <Text style={styles.text}>You&apos;ve reached the end</Text>
      </View>
    );
  }

  return null;
}

const useStyles = makeStyles((colors) => ({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.lg,
  },
  errorBox: {
    gap: spacing.md,
    paddingVertical: spacing.lg,
  },
  text: {
    ...typography.body,
    color: colors.textMuted,
  },
  errorText: {
    color: colors.error,
    textAlign: 'center',
  },
}));
