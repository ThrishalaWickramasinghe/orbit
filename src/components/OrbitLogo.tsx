import { StyleSheet, View } from 'react-native';

import { brandColors } from '../theme';

type Props = {
  size?: number;
};

// The ORBIT logo: a planet with a tilted ring and a small moon, drawn with
// plain Views (no image file needed). The ring is drawn twice: the full ring
// behind the planet, and its lower half again in front, so the planet looks
// like it sits inside the ring.
export function OrbitLogo({ size = 96 }: Props) {
  const planet = size * 0.4;
  const ringWidth = size * 0.82;
  const ringHeight = size * 0.28;
  const ringBorder = Math.max(2, size * 0.04);
  const moon = size * 0.11;

  const ring = {
    width: ringWidth,
    height: ringHeight,
    borderRadius: ringHeight,
    borderWidth: ringBorder,
    borderColor: brandColors.ring,
  };

  return (
    <View
      style={[styles.badge, { width: size, height: size, borderRadius: size * 0.28 }]}
      accessibilityRole="image"
      accessibilityLabel="ORBIT logo"
    >
      <View style={[styles.tilted, { width: ringWidth, height: ringHeight }]}>
        {/* Back of the ring */}
        <View style={[styles.absolute, ring]} />
        {/* Planet */}
        <View
          style={[
            styles.planet,
            {
              width: planet,
              height: planet,
              borderRadius: planet / 2,
              top: (ringHeight - planet) / 2,
              left: (ringWidth - planet) / 2,
            },
          ]}
        />
        {/* Front (lower half) of the ring, drawn over the planet */}
        <View
          style={[
            styles.absolute,
            styles.clip,
            { top: ringHeight / 2, width: ringWidth, height: ringHeight / 2 },
          ]}
        >
          <View style={[styles.absolute, ring, { top: -ringHeight / 2 }]} />
        </View>
      </View>
      {/* Moon */}
      <View
        style={[
          styles.moon,
          {
            width: moon,
            height: moon,
            borderRadius: moon / 2,
            top: size * 0.16,
            right: size * 0.16,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    backgroundColor: brandColors.space,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
  tilted: {
    transform: [{ rotate: '-20deg' }],
  },
  absolute: {
    position: 'absolute',
    left: 0,
    top: 0,
  },
  clip: {
    overflow: 'hidden',
  },
  planet: {
    position: 'absolute',
    backgroundColor: brandColors.planet,
  },
  moon: {
    position: 'absolute',
    backgroundColor: brandColors.ring,
  },
});
