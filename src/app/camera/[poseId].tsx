import { useLocalSearchParams } from 'expo-router';

import { CameraRouteGate } from '@/components/camera/CameraRouteGate';

export default function CameraPoseScreen() {
  const { poseId } = useLocalSearchParams<{ poseId: string }>();
  return <CameraRouteGate poseId={poseId ?? ''} />;
}
