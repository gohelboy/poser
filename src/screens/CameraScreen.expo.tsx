import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';

import { AppIcon } from '@/components/AppIcon';
import { CameraScreenContent } from '@/components/camera/CameraScreenContent';
import { ExpoLiveCameraView } from '@/components/camera/ExpoLiveCameraView';
import { AppText } from '@/components/ui/AppText';
import { PrimaryCTA } from '@/components/ui/PrimaryCTA';
import { Palette, Space } from '@/constants/poseguide-theme';
import { useAppRouter } from '@/hooks/use-app-router';
import { useExpoCameraSession } from '@/hooks/use-expo-camera-session';
import type { PoseReference } from '@/types/pose-reference';
import { usePoseCameraPermissions } from '@/utils/camera';

type Props = {
  poseReference: PoseReference;
};

export default function CameraScreenExpo({ poseReference }: Props) {
  const router = useAppRouter();
  const { permission, requestPermission } = usePoseCameraPermissions();
  const session = useExpoCameraSession();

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
      session={session}
      proCamera={false}
      cameraPreview={
        <ExpoLiveCameraView
          cameraRef={session.cameraRef}
          facing={session.facing}
          isActive={session.isActive}
          mirror={session.facing === 'front'}
          flashMode={session.flashMode}
          onCameraReady={() => {
            session.setMountError(null);
            session.setCameraReady(true);
          }}
          onMountError={(message) => {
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
