import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeInUp, FadeOutUp } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/AppText';
import { Layout } from '@/constants/layout';
import { Palette, Radii, Space } from '@/constants/poseguide-theme';

type Props = {
  visible: boolean;
  message: string;
  onDismiss: () => void;
  durationMs?: number;
};

export function Toast({
  visible,
  message,
  onDismiss,
  durationMs = 2400,
}: Props) {
  const insets = useSafeAreaInsets();

  useEffect(() => {
    if (!visible) {
      return;
    }
    const timer = setTimeout(onDismiss, durationMs);
    return () => clearTimeout(timer);
  }, [visible, durationMs, onDismiss]);

  if (!visible) {
    return null;
  }

  return (
    <View
      style={[styles.host, { top: insets.top + Space.sm }]}
      pointerEvents="none"
      accessibilityLiveRegion="polite">
      <Animated.View
        entering={FadeInUp.duration(220)}
        exiting={FadeOutUp.duration(160)}
        style={styles.pill}>
        <AppText variant="body" style={styles.text}>
          {message}
        </AppText>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  host: {
    position: 'absolute',
    left: Layout.screenPaddingX,
    right: Layout.screenPaddingX,
    alignItems: 'center',
    zIndex: 100,
  },
  pill: {
    maxWidth: '100%',
    paddingHorizontal: Space.md,
    paddingVertical: 12,
    borderRadius: Radii.pill,
    backgroundColor: 'rgba(28,28,30,0.92)',
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Palette.strokeStrong,
  },
  text: {
    fontWeight: '600',
    textAlign: 'center',
  },
});
