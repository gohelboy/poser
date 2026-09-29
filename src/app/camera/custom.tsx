import { CameraRouteGate } from '@/components/camera/CameraRouteGate';
import { CUSTOM_POSE_ID } from '@/data/resolve-camera-pose';

export default function CameraCustomPoseScreen() {
  return <CameraRouteGate poseId={CUSTOM_POSE_ID} />;
}
