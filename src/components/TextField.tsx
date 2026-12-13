import { Feather } from '@expo/vector-icons';
import { useState, type ComponentProps } from 'react';
import { Pressable, Text, TextInput, View, type TextInputProps } from 'react-native';

import { makeStyles, MIN_TOUCH_TARGET, radius, spacing, typography, useTheme } from '../theme';

export type TextFieldProps = TextInputProps & {
  label: string;
  error?: string;
  icon?: ComponentProps<typeof Feather>['name'];
};

// A labelled text input with an optional icon and error message.
// Password fields (secureTextEntry) get a show/hide button.
export function TextField({ label, error, icon, secureTextEntry, ...inputProps }: TextFieldProps) {
  const { colors, isDark } = useTheme();
  const styles = useStyles();
  const [isHidden, setIsHidden] = useState(true);
  const isPassword = secureTextEntry === true;

  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <View style={[styles.inputRow, error ? styles.inputRowError : null]}>
        {icon ? <Feather name={icon} size={18} color={colors.textMuted} /> : null}
        <TextInput
          style={styles.input}
          placeholderTextColor={colors.textMuted}
          keyboardAppearance={isDark ? 'dark' : 'light'}
          secureTextEntry={isPassword && isHidden}
          accessibilityLabel={label}
          {...inputProps}
        />
        {isPassword ? (
          <Pressable
            onPress={() => setIsHidden((hidden) => !hidden)}
            accessibilityRole="button"
            accessibilityLabel={isHidden ? 'Show password' : 'Hide password'}
            hitSlop={8}
            style={styles.toggle}
          >
            <Feather name={isHidden ? 'eye' : 'eye-off'} size={18} color={colors.textMuted} />
          </Pressable>
        ) : null}
      </View>
      {error ? (
        <Text style={styles.error} accessibilityLiveRegion="polite">
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const useStyles = makeStyles((colors) => ({
  container: {
    gap: spacing.xs,
  },
  label: {
    ...typography.caption,
    fontWeight: '600',
    color: colors.text,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    minHeight: MIN_TOUCH_TARGET,
    paddingHorizontal: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    backgroundColor: colors.background,
  },
  inputRowError: {
    borderColor: colors.error,
  },
  input: {
    ...typography.body,
    flex: 1,
    color: colors.text,
    paddingVertical: spacing.sm,
  },
  toggle: {
    minWidth: MIN_TOUCH_TARGET,
    minHeight: MIN_TOUCH_TARGET,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: -spacing.md,
  },
  error: {
    ...typography.caption,
    color: colors.error,
  },
}));
