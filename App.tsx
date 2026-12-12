import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

import { colors, spacing, typography } from './src/theme';

// Temporary home screen. Replaced by the navigation container in the
// navigation step.
export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Orbit</Text>
      <Text style={styles.subtitle}>Space news, one scroll at a time.</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
  },
  title: {
    ...typography.title,
    color: colors.primary,
  },
  subtitle: {
    ...typography.body,
    color: colors.textMuted,
    marginTop: spacing.sm,
  },
});
