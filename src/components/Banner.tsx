import { Feather } from '@expo/vector-icons';
import { Text, View } from 'react-native';

import { makeStyles, radius, spacing, typography, useTheme } from '../theme';

type Props = {
  type: 'error' | 'success';
  message: string;
};

// A coloured message box, e.g. a login error or a "registered" confirmation.
export function Banner({ type, message }: Props) {
  const { colors } = useTheme();
  const styles = useStyles();
  const color = type === 'error' ? colors.error : colors.success;

  return (
    <View
      style={[styles.container, { borderColor: color }]}
      accessibilityRole="alert"
      accessibilityLiveRegion="polite"
    >
      <Feather name={type === 'error' ? 'alert-circle' : 'check-circle'} size={18} color={color} />
      <Text style={[styles.text, { color }]}>{message}</Text>
    </View>
  );
}

const useStyles = makeStyles((colors) => ({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
    padding: spacing.md,
    borderWidth: 1,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
  },
  text: {
    ...typography.body,
    flex: 1,
  },
}));
