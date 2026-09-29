import { BlurView } from 'expo-blur';
import { type ReactNode } from 'react';
import { Platform, StyleSheet, View, type ViewStyle } from 'react-native';

import { Palette, Radii } from '@/constants/poseguide-theme';

type Props = {
  children: ReactNode;
  style?: ViewStyle;
  intensity?: number;
};

export function GlassPanel({ children, style, intensity = 42 }: Props) {
  if (Platform.OS === 'web') {
    return (
      <View style={[styles.fallback, style]}>
        {children}
      </View>
    );
  }

  return (
    <BlurView intensity={intensity} tint="dark" style={[styles.blur, style]}>
      <View style={styles.inner}>{children}</View>
    </BlurView>
  );
}

const styles = StyleSheet.create({
  blur: {
    overflow: 'hidden',
    borderRadius: Radii.xl,
    borderWidth: 1,
    borderColor: Palette.stroke,
  },
  inner: {
    backgroundColor: 'rgba(8,8,10,0.35)',
  },
  fallback: {
    backgroundColor: 'rgba(14,14,16,0.88)',
    borderRadius: Radii.xl,
    borderWidth: 1,
    borderColor: Palette.stroke,
  },
});
