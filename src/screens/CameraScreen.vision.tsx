import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';

import { AppIcon } from '@/components/AppIcon';
import { CameraScreenContent } from '@/components/camera/CameraScreenContent';
import { VisionLiveCameraView } from '@/components/camera/VisionLiveCameraView';
import { AppText } from '@/components/ui/AppText';
import { PrimaryCTA } from '@/components/ui/PrimaryCTA';
import { Palette, Space } from '@/constants/poseguide-theme';
import { useAppRouter } from '@/hooks/use-app-router';
import { useVisionCameraSession } from '@/hooks/use-vision-camera-session';
import type { CameraSession } from '@/types/camera-session';
import type { PoseReference } from '@/types/pose-reference';
import { usePoseCameraPermissions } from '@/utils/camera';

type Props = {
  poseReference: PoseReference;
};

export default function CameraScreenVision({ poseReference }: Props) {
  const router = useAppRouter();
  const { permission, requestPermission } = usePoseCameraPermissions();
  const session = useVisionCameraSession();

  if (!permission) {
    return (
      <View style={styles.permissionScreen}>
        <ActivityIndicator color={Palette.text} />
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.permissionScreen}>
        <AppIcon size={56} variant="app" />
        <AppText variant="title">Enable camera</AppText>
        <AppText variant="subtitle" muted style={styles.permissionBody}>
          POSER overlays the reference on your live preview. The overlay is never saved in your
          photo.
        </AppText>
        <PrimaryCTA label="Continue" onPress={requestPermission} />
        <Pressable onPress={() => router.back()}>
          <AppText variant="caption" muted>
            Not now
          </AppText>
        </Pressable>
      </View>
    );
  }

  return (
    <CameraScreenContent
      poseReference={poseReference}
      session={session as CameraSession}
      proCamera={true}
      cameraPreview={
        <VisionLiveCameraView
          cameraRef={session.cameraRef}
          device={session.device}
          photoOutput={session.photoOutput}
          isActive={session.isActive}
          exposureBias={session.exposureBias}
          onPreviewStarted={() => {
            session.setMountError(null);
            session.setCameraReady(true);
          }}
          onError={(message) => {
            session.setMountError(message);
            session.setCameraReady(false);
          }}
        />
      }
    />
  );
}

const styles = StyleSheet.create({
  permissionScreen: {
    flex: 1,
    backgroundColor: Palette.bg,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Space.lg,
    gap: Space.md,
  },
  permissionBody: {
    textAlign: 'center',
    maxWidth: 320,
  },
});
