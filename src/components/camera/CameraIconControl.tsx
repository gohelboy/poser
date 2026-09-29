import Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/AppText';
import { BlurPill } from '@/components/ui/BlurPill';
import { Palette } from '@/constants/poseguide-theme';

type IconName = ComponentProps<typeof Ionicons>['name'];

type Props = {
  name: IconName;
  label?: string;
  active?: boolean;
  variant?: 'pill' | 'dock';
  onPress: () => void;
  accessibilityLabel: string;
};

const DOCK_ICON = 23;

export function CameraIconControl({
  name,
  label,
  active,
  variant = 'pill',
  onPress,
  accessibilityLabel,
}: Props) {
  const iconColor = active && variant === 'dock' ? Palette.bg : Palette.text;

  const icon = (
    <>
      <Ionicons name={name} size={variant === 'dock' ? DOCK_ICON : 22} color={iconColor} />
      {label ? (
        <AppText variant="caption" style={[styles.label, active && styles.labelActive]}>
          {label}
        </AppText>
      ) : null}
    </>
  );

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      onPress={onPress}
      hitSlop={6}
      style={({ pressed }) => [styles.hit, variant === 'dock' && styles.hitDock, pressed && styles.pressed]}>
      {variant === 'dock' ? (
        <View style={[styles.dockBtn, active && styles.dockBtnActive]}>{icon}</View>
      ) : (
        <BlurPill style={active ? { ...styles.pill, ...styles.pillActive } : styles.pill}>
          <View style={styles.inner}>{icon}</View>
        </BlurPill>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  hit: {
    alignItems: 'center',
  },
  hitDock: {
    minWidth: 48,
    alignItems: 'center',
  },
  pressed: {
    opacity: 0.82,
  },
  pill: {
    borderRadius: 999,
  },
  pillActive: {
    backgroundColor: 'rgba(255,255,255,0.92)',
  },
  inner: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dockBtn: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: 'rgba(255,255,255,0.06)',
  },
  dockBtnActive: {
    backgroundColor: Palette.text,
    borderColor: 'transparent',
  },
  label: {
    position: 'absolute',
    bottom: -18,
    fontSize: 10,
  },
  labelActive: {
    color: Palette.text,
  },
});
