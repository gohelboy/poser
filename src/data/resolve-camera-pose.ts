import type { PoseReference } from '@/types/pose-reference';
import { getCustomPoseReferenceUri } from '@/utils/custom-pose-reference';
import {
  referenceFromBuiltInPoseId,
  referenceFromGalleryUri,
} from '@/utils/pose-reference-builders';

export const CUSTOM_POSE_ID = 'custom';

export function isCustomPoseId(poseId: string): boolean {
  return poseId === CUSTOM_POSE_ID;
}

/** Resolve a camera route param into a PoseReference for the overlay. */
export function resolveCameraPoseReference(poseId: string): PoseReference | null {
  if (isCustomPoseId(poseId)) {
    const uri = getCustomPoseReferenceUri();
    if (!uri) {
      return null;
    }
    const ref = referenceFromGalleryUri(uri);
    return { ...ref, id: CUSTOM_POSE_ID };
  }
  return referenceFromBuiltInPoseId(poseId);
}
