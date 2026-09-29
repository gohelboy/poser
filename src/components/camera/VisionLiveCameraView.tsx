import { memo, type RefObject } from 'react';
import { StyleSheet, View } from 'react-native';
import {
  Camera,
  type CameraPhotoOutput,
  type CameraRef,
  type CameraDevice,
} from 'react-native-vision-camera';

type Props = {
  cameraRef: RefObject<CameraRef | null>;
  device: CameraDevice | undefined;
  photoOutput: CameraPhotoOutput;
  isActive: boolean;
  exposureBias: number;
  onPreviewStarted: () => void;
  onError: (message: string) => void;
};

function VisionLiveCameraViewComponent({
  cameraRef,
  device,
  photoOutput,
  isActive,
  exposureBias,
  onPreviewStarted,
  onError,
}: Props) {
  if (!device) {
    return <View style={[StyleSheet.absoluteFill, { backgroundColor: '#000' }]} />;
  }

  return (
    <Camera
      ref={cameraRef}
      style={StyleSheet.absoluteFill}
      device={device}
      isActive={isActive}
      outputs={[photoOutput]}
      exposure={exposureBias}
      onPreviewStarted={onPreviewStarted}
      onError={(error) => onError(error.message)}
    />
  );
}

export const VisionLiveCameraView = memo(VisionLiveCameraViewComponent);
