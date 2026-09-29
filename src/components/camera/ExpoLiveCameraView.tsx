import { CameraView } from 'expo-camera';
import { memo, type RefObject } from 'react';
import { StyleSheet } from 'react-native';

import type { CameraFlashMode } from '@/types/camera-flash';

type Facing = 'front' | 'back';

type Props = {
  cameraRef: RefObject<CameraView | null>;
  facing: Facing;
  isActive: boolean;
  mirror: boolean;
  flashMode: CameraFlashMode;
  onCameraReady: () => void;
  onMountError: (message: string) => void;
};

function ExpoLiveCameraViewComponent({
  cameraRef,
  facing,
  isActive,
  mirror,
  flashMode,
  onCameraReady,
  onMountError,
}: Props) {
  return (
    <CameraView
      ref={cameraRef}
      style={StyleSheet.absoluteFill}
      facing={facing}
      mode="picture"
      mirror={mirror}
      flash={flashMode}
      active={isActive}
      onCameraReady={onCameraReady}
      onMountError={({ message }) => onMountError(message)}
    />
  );
}

export const ExpoLiveCameraView = memo(ExpoLiveCameraViewComponent);
