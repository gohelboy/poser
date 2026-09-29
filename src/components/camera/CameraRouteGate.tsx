import { StyleSheet, View } from 'react-native';

import { AppIcon } from '@/components/AppIcon';
import { AppText } from '@/components/ui/AppText';
import { PrimaryCTA } from '@/components/ui/PrimaryCTA';
import { Palette, Space } from '@/constants/poseguide-theme';
import { resolveCameraPoseReference } from '@/data/resolve-camera-pose';
import { useAppRouter } from '@/hooks/use-app-router';
import CameraScreenExpo from '@/screens/CameraScreen.expo';
import { isExpoGo } from '@/utils/camera-pro';

type Props = {
  poseId: string;
};

export function CameraRouteGate({ poseId }: Props) {
  const router = useAppRouter();
  const reference = resolveCameraPoseReference(poseId);

  if (!reference) {
    return (
      <View style={styles.missing}>
        <AppIcon size={64} variant="app" />
        <AppText variant="title">Pose not found</AppText>
        <AppText variant="caption" muted style={styles.missingBody}>
          Choose a pose reference and try again.
        </AppText>
        <PrimaryCTA label="Choose pose" onPress={() => router.replace('/')} />
      </View>
    );
  }

  if (isExpoGo()) {
    return <CameraScreenExpo poseReference={reference} />;
  }

  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const CameraScreenVision = require('@/screens/CameraScreen.vision')
    .default as typeof CameraScreenExpo;
  return <CameraScreenVision poseReference={reference} />;
}

const styles = StyleSheet.create({
  missing: {
    flex: 1,
    backgroundColor: Palette.bg,
    alignItems: 'center',
    justifyContent: 'center',
    padding: Space.lg,
    gap: Space.md,
  },
  missingBody: {
    textAlign: 'center',
  },
});
