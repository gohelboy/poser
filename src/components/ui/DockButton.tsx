import Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { Layout } from '@/constants/layout';
import { Palette } from '@/constants/poseguide-theme';

type Props = {
  icon: ComponentProps<typeof Ionicons>['name'];
  label: string;
  onPress: () => void;
  accessibilityLabel?: string;
};

export function DockButton({ icon, label, onPress, accessibilityLabel }: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      style={({ pressed }) => [styles.wrap, pressed && styles.pressed]}>
      <Ionicons name={icon} size={Layout.iconSize} color={Palette.text} />
      <AppText variant="caption">{label}</AppText>
    </Pressable>
  );
}

/** Spacer matching dock side action width for balanced toolbars. */
export function DockSideSpacer() {
  return <View style={styles.spacer} />;
}

const styles = StyleSheet.create({
  wrap: {
    minWidth: 72,
    alignItems: 'center',
    gap: 4,
  },
  pressed: {
    opacity: 0.85,
  },
  spacer: {
    minWidth: 72,
  },
});
