import { Image } from 'expo-image';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { AppText } from '@/components/ui/AppText';
import { PrimaryCTA } from '@/components/ui/PrimaryCTA';
import { ScreenEnter } from '@/components/ui/ScreenEnter';
import { ScreenHeader } from '@/components/ui/ScreenHeader';
import { Layout } from '@/constants/layout';
import { Palette, Radii, Space } from '@/constants/poseguide-theme';
import { useAppRouter } from '@/hooks/use-app-router';
import { getCustomPoseReferenceUri } from '@/utils/custom-pose-reference';

export default function CustomPosePreviewScreen() {
  const router = useAppRouter();
  const insets = useSafeAreaInsets();
  const [uri] = useState(() => getCustomPoseReferenceUri());

  useEffect(() => {
    if (!uri) {
      router.replace('/');
    }
  }, [uri, router]);

  if (!uri) {
    return null;
  }

  const onUsePose = () => {
    router.replace('/camera/custom');
  };

  return (
    <View style={styles.root}>
      <ScreenEnter style={styles.enter}>
        <ScreenHeader onBack={() => router.back()} title="Pose preview" />

        <View style={styles.stage}>
          <Image source={{ uri }} style={styles.image} contentFit="contain" />
        </View>

        <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, Space.md) }]}>
          <AppText variant="caption" muted style={styles.hint}>
            From your library — used only as an on-screen guide, not uploaded.
          </AppText>
          <PrimaryCTA label="Use this pose" onPress={onUsePose} />
        </View>
      </ScreenEnter>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: Palette.bg,
  },
  enter: {
    flex: 1,
  },
  stage: {
    flex: 1,
    marginHorizontal: Layout.screenPaddingX,
    marginTop: Space.sm,
    borderRadius: Radii.lg,
    overflow: 'hidden',
    backgroundColor: Palette.surface,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Layout.iconButtonBorder,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  footer: {
    paddingHorizontal: Layout.screenPaddingX,
    paddingTop: Space.md,
    gap: Space.sm,
  },
  hint: {
    textAlign: 'center',
  },
});
