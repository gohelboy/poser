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

/** Full-width photography card for category browsing. */
export const PoseListCard = memo(function PoseListCard({ pose }: Props) {
  return (
    <NavLink
      href={{ pathname: '/camera/[poseId]', params: { poseId: pose.id } }}
      accessibilityLabel={pose.title}>
      <View style={styles.card}>
        <PoseImage poseId={pose.id} source={pose.image} style={styles.image} />
        <LinearGradient
          colors={[...Layout.cardScrim]}
          locations={[0.35, 0.72, 1]}
          style={StyleSheet.absoluteFill}
        />
        <View style={styles.footer}>
          <AppText variant="title" style={styles.title}>
            {pose.title}
          </AppText>
          <AppText variant="caption" muted numberOfLines={2}>
            {pose.description}
          </AppText>
        </View>
      </View>
    </NavLink>
  );
});

const styles = StyleSheet.create({
  card: {
    borderRadius: Radii.lg,
    overflow: 'hidden',
    backgroundColor: Palette.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Layout.iconButtonBorder,
  },
  image: {
    width: '100%',
    aspectRatio: Layout.categoryCardAspect,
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
    fontSize: 20,
    lineHeight: 24,
    letterSpacing: -0.2,
  },
});
