import Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps } from 'react';
import { Pressable, StyleSheet, type ViewStyle } from 'react-native';

import { Layout } from '@/constants/layout';
import { Palette } from '@/constants/poseguide-theme';
import { hapticSelection } from '@/utils/haptics';

type Props = {
  name: ComponentProps<typeof Ionicons>['name'];
  onPress: () => void;
  accessibilityLabel: string;
  size?: number;
  variant?: 'glass' | 'solid';
  style?: ViewStyle;
};

export function IconButton({
  name,
  onPress,
  accessibilityLabel,
  size = Layout.iconSize,
  variant = 'glass',
  style,
}: Props) {
  return (
    <Pressable
      onPress={onPress}
      onPressIn={() => void hapticSelection()}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      hitSlop={8}
      style={({ pressed }) => [
        styles.base,
        variant === 'solid' ? styles.solid : styles.glass,
        pressed && styles.pressed,
        style,
      ]}>
      <Ionicons name={name} size={size} color={Palette.text} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    width: Layout.iconButtonSize,
    height: Layout.iconButtonSize,
    borderRadius: Layout.iconButtonRadius,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Layout.iconButtonBorder,
  },
  glass: {
    backgroundColor: Layout.iconButtonBg,
  },
  solid: {
    backgroundColor: Layout.iconButtonBgSolid,
  },
  pressed: {
    opacity: 0.88,
  },
});
