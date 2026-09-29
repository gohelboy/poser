import { Image } from 'react-native';

import { getPoseById } from '@/data/poses';
import type { Pose } from '@/types/pose';
import type { PoseReference } from '@/types/pose-reference';

export function referenceFromBuiltInPose(pose: Pose): PoseReference {
  const resolved = Image.resolveAssetSource(pose.image);
  return {
    id: pose.id,
    imageUri: resolved.uri,
    source: 'builtin',
    title: pose.title,
    metadata: {
      category: pose.category,
      description: pose.description,
    },
  };
}

export function referenceFromBuiltInPoseId(poseId: string): PoseReference | null {
  const pose = getPoseById(poseId);
  if (!pose) {
    return null;
  }
  return referenceFromBuiltInPose(pose);
}

export function referenceFromGalleryUri(uri: string, title = 'Your photo'): PoseReference {
  return {
    id: `gallery-${Date.now()}`,
    imageUri: uri,
    source: 'gallery',
    title,
    metadata: {},
  };
}

export function isExternalReference(reference: PoseReference): boolean {
  return reference.source !== 'builtin';
}
