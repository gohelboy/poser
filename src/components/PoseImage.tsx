import { Image, type ImageSource } from 'expo-image';
import { memo, useMemo } from 'react';
import { type ImageSourcePropType, StyleSheet, View, type ViewStyle } from 'react-native';

import { Palette } from '@/constants/poseguide-theme';
import { getPoseRemoteUri } from '@/data/pose-remote-uris';

type Props = {
  poseId: string;
  source: ImageSourcePropType;
  style?: ViewStyle;
  contentFit?: 'cover' | 'contain';
  /** Disable cross-fade on updates (use on camera overlay). */
  staticImage?: boolean;
  priority?: 'low' | 'normal' | 'high';
};

function PoseImageComponent({
  poseId,
  source,
  style,
  contentFit = 'cover',
  staticImage = false,
  priority = 'normal',
}: Props) {
  const imageSource = useMemo(() => {
    const remote = getPoseRemoteUri(poseId);
    return remote
      ? ([source, { uri: remote }] as ImageSource[])
      : (source as ImageSource);
  }, [poseId, source]);

  return (
    <View style={[styles.wrap, style]}>
      <Image
        source={imageSource}
        style={StyleSheet.absoluteFill}
        contentFit={contentFit}
        transition={staticImage ? 0 : 160}
        recyclingKey={poseId}
        cachePolicy="memory-disk"
        priority={priority}
        allowDownscaling
        placeholder={staticImage ? undefined : { blurhash: 'L6PZfSi_.AyE_3t7t7R**0o#DgR4' }}
      />
    </View>
  );
}

export const PoseImage = memo(PoseImageComponent);

const styles = StyleSheet.create({
  wrap: {
    overflow: 'hidden',
    backgroundColor: Palette.surface,
  },
});
