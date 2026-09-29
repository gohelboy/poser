import { type ReactNode } from 'react';
import { Pressable, type PressableProps, StyleSheet } from 'react-native';

import { hapticLight, hapticSelection } from '@/utils/haptics';

type HapticMode = 'light' | 'selection' | 'none';

type Props = PressableProps & {
  children: ReactNode;
  haptic?: HapticMode;
};

export function PressableScale({
  children,
  style,
  haptic = 'light',
  onPressIn,
  ...props
}: Props) {
  const handlePressIn: PressableProps['onPressIn'] = (event) => {
    if (haptic === 'light') {
      void hapticLight();
    } else if (haptic === 'selection') {
      void hapticSelection();
    }
    onPressIn?.(event);
  };

  return (
    <Pressable
      {...props}
      onPressIn={handlePressIn}
      style={(state) => [
        typeof style === 'function' ? style(state) : style,
        state.pressed && styles.pressed,
      ]}>
      {children}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pressed: {
    transform: [{ scale: 0.97 }],
    opacity: 0.92,
  },
});
