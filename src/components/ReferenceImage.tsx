import { Image } from 'expo-image';
import { memo } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';

import { Palette } from '@/constants/poseguide-theme';
import { getPoseRemoteUri } from '@/data/pose-remote-uris';
import type { PoseReference } from '@/types/pose-reference';

type Props = {
  reference: PoseReference;
  style?: ViewStyle;
  contentFit?: 'cover' | 'contain';
  staticImage?: boolean;
  priority?: 'low' | 'normal' | 'high';
};

function ReferenceImageComponent({
  reference,
  style,
  contentFit = 'cover',
  staticImage = false,
  priority = 'normal',
}: Props) {
  const remote =
    reference.source === 'builtin' ? getPoseRemoteUri(reference.id) : undefined;
  const source = remote
    ? [{ uri: reference.imageUri }, { uri: remote }]
    : { uri: reference.imageUri };

  return (
    <View style={[styles.wrap, style]}>
      <Image
        source={source}
        style={StyleSheet.absoluteFill}
        contentFit={contentFit}
        transition={staticImage ? 0 : 160}
        recyclingKey={reference.id}
        cachePolicy="memory-disk"
        priority={priority}
        allowDownscaling
        placeholder={staticImage ? undefined : { blurhash: 'L6PZfSi_.AyE_3t7t7R**0o#DgR4' }}
      />
    </View>
  );
}

export const ReferenceImage = memo(ReferenceImageComponent);

const styles = StyleSheet.create({
  wrap: {
    overflow: 'hidden',
    backgroundColor: Palette.surface,
  },
});
