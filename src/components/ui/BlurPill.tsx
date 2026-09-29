import { BlurView } from 'expo-blur';
import { Platform, StyleSheet, View, type ViewStyle } from 'react-native';

type Props = {
  children: React.ReactNode;
  style?: ViewStyle;
  intensity?: number;
};

export function BlurPill({ children, style, intensity = 42 }: Props) {
  if (Platform.OS === 'web') {
    return <View style={[styles.fallback, style]}>{children}</View>;
  }

  return (
    <BlurView intensity={intensity} tint="dark" style={[styles.pill, style]}>
      {children}
    </BlurView>
  );
}

const styles = StyleSheet.create({
  pill: {
    overflow: 'hidden',
    borderRadius: 999,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255,255,255,0.14)',
  },
  fallback: {
    borderRadius: 999,
    backgroundColor: 'rgba(28,28,30,0.72)',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255,255,255,0.12)',
  },
});
