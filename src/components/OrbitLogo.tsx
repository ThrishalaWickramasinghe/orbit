import { Image, StyleSheet, View } from 'react-native';

type Props = {
  size?: number;
};

// The ORBIT logo. It uses the same artwork as the app icon (assets/logo.png),
// so the login screen and the phone's home screen show the same icon.
export function OrbitLogo({ size = 96 }: Props) {
  const radius = size * 0.28;

  return (
    <View
      style={[styles.shadow, { width: size, height: size, borderRadius: radius }]}
      accessibilityRole="image"
      accessibilityLabel="ORBIT logo"
    >
      <Image
        source={require('../../assets/logo.png')}
        style={{ width: size, height: size, borderRadius: radius }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  shadow: {
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
});
