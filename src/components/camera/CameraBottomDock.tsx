import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import type { ReactNode } from 'react';
import { Platform, StyleSheet, View } from 'react-native';

import { Layout } from '@/constants/layout';
import { Palette, Radii, Space } from '@/constants/poseguide-theme';

type Props = {
  extension: ReactNode | null;
  controls: ReactNode;
  bottomInset: number;
};

export function CameraBottomDock({ extension, controls, bottomInset }: Props) {
  const wrapStyle = {
    marginBottom: Math.max(bottomInset, Space.sm) + Space.xs,
  };

  const shell = (
    <>
      {extension ? (
        <>
          <View style={styles.extension}>
            <View style={styles.grabber} />
            {extension}
          </View>
          <View style={styles.separator} />
        </>
      ) : null}
      <View style={styles.controls}>{controls}</View>
    </>
  );

  if (Platform.OS === 'web') {
    return (
      <View style={[styles.wrap, wrapStyle]}>
        <View style={styles.fallback}>{shell}</View>
      </View>
    );
  }

  return (
    <View style={[styles.wrap, wrapStyle]}>
      <BlurView intensity={56} tint="dark" style={styles.blur}>
        <LinearGradient
          colors={['rgba(255,255,255,0.07)', 'transparent']}
          style={styles.highlight}
          pointerEvents="none"
        />
        <View style={styles.inner}>{shell}</View>
      </BlurView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    marginHorizontal: Layout.dockMarginX,
  },
  blur: {
    overflow: 'hidden',
    borderRadius: Radii.xl,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Palette.strokeStrong,
  },
  inner: {
    backgroundColor: 'rgba(6,6,8,0.58)',
  },
  fallback: {
    overflow: 'hidden',
    borderRadius: Radii.xl,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Palette.strokeStrong,
    backgroundColor: 'rgba(10,10,12,0.94)',
  },
  highlight: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 40,
  },
  extension: {
    paddingTop: Space.sm,
    paddingHorizontal: Layout.screenPaddingX,
    paddingBottom: Space.sm,
    gap: Space.sm,
  },
  grabber: {
    alignSelf: 'center',
    width: 36,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.28)',
    marginBottom: Space.xs,
  },
  separator: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: 'rgba(255,255,255,0.1)',
    marginHorizontal: Layout.screenPaddingX,
  },
  controls: {
    paddingHorizontal: Space.md,
    paddingVertical: Space.sm,
  },
});
