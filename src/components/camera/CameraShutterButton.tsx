import { Pressable, StyleSheet, View } from 'react-native';

import { Palette } from '@/constants/poseguide-theme';
import { hapticLight } from '@/utils/haptics';

type Props = {
  disabled?: boolean;
  onPress: () => void;
};

export function CameraShutterButton({ disabled, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Take photo"
      onPress={onPress}
      onPressIn={() => void hapticLight()}
      disabled={disabled}
      style={({ pressed }) => [
        styles.outer,
        disabled && styles.disabled,
        pressed && !disabled && styles.pressed,
      ]}>
      <View style={styles.inner} />
    </Pressable>
  );
}

const OUTER = 68;
const INNER = 54;

const styles = StyleSheet.create({
  outer: {
    width: OUTER,
    height: OUTER,
    borderRadius: OUTER / 2,
    borderWidth: 3,
    borderColor: Palette.captureRing,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.15)',
  },
  inner: {
    width: INNER,
    height: INNER,
    borderRadius: INNER / 2,
    backgroundColor: Palette.captureCore,
  },
  disabled: {
    opacity: 0.42,
  },
  pressed: {
    transform: [{ scale: 0.96 }],
    opacity: 0.94,
  },
});
