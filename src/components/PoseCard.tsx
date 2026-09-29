import { LinearGradient } from 'expo-linear-gradient';
import { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import { PoseImage } from '@/components/PoseImage';
import { AppText } from '@/components/ui/AppText';
import { NavLink } from '@/components/ui/NavLink';
import { Layout } from '@/constants/layout';
import { Palette, Radii, Space } from '@/constants/poseguide-theme';
import type { Pose } from '@/types/pose';

type Props = {
  pose: Pose;
};

export const PoseCard = memo(function PoseCard({ pose }: Props) {
  return (
    <NavLink
      href={{ pathname: '/camera/[poseId]', params: { poseId: pose.id } }}
      style={styles.pressable}
      accessibilityLabel={pose.title}>
      <View style={styles.card}>
        <PoseImage poseId={pose.id} source={pose.image} style={styles.image} />
        <LinearGradient
          colors={[...Layout.cardScrimCompact]}
          style={styles.gradient}
        />
        <View style={styles.footer}>
          <AppText variant="body" style={styles.title} numberOfLines={2}>
            {pose.title}
          </AppText>
        </View>
      </View>
    </NavLink>
  );
});

const styles = StyleSheet.create({
  pressable: {
    flex: 1,
  },
  card: {
    borderRadius: Radii.lg,
    overflow: 'hidden',
    backgroundColor: Palette.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Layout.iconButtonBorder,
  },
  image: {
    width: '100%',
    aspectRatio: Layout.poseGridAspect,
  },
  gradient: {
    ...StyleSheet.absoluteFill,
    top: '45%',
  },
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    padding: Space.md,
    gap: Space.xs,
  },
  title: {
    fontWeight: '600',
    fontSize: 14,
    lineHeight: 18,
  },
});
