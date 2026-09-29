import { Image } from 'expo-image';
import { useCallback, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { AppIcon } from '@/components/AppIcon';
import { AppText } from '@/components/ui/AppText';
import { BlurPill } from '@/components/ui/BlurPill';
import { IconButton } from '@/components/ui/IconButton';
import { PressableScale } from '@/components/ui/PressableScale';
import { ScreenEnter } from '@/components/ui/ScreenEnter';
import { Toast } from '@/components/ui/Toast';
import { Layout } from '@/constants/layout';
import { Palette, Radii, Space } from '@/constants/poseguide-theme';
import {
  clearCapturedPhotoUri,
  getCapturedPhotoUri,
  getCapturedPoseId,
} from '@/utils/capture-session';
import { uriWithRotation } from '@/utils/image-export';
import { hapticMedium } from '@/utils/haptics';
import { useAppRouter } from '@/hooks/use-app-router';
import { savePhotoToGallery, sharePhoto } from '@/utils/media';

export default function PreviewScreen() {
  const router = useAppRouter();
  const [uri] = useState(() => getCapturedPhotoUri());
  const [rotation, setRotation] = useState(0);
  const [isSaving, setIsSaving] = useState(false);
  const [saveToastVisible, setSaveToastVisible] = useState(false);
  const dismissSaveToast = useCallback(() => setSaveToastVisible(false), []);

  const returnToCamera = useCallback(() => {
    const poseId = getCapturedPoseId();
    clearCapturedPhotoUri();
    if (router.raw.canGoBack()) {
      router.back();
      return;
    }
    if (poseId) {
      router.replace(`/camera/${poseId}`);
      return;
    }
    router.replace('/');
  }, [router]);

  if (!uri) {
    return (
      <View style={styles.emptyState}>
        <AppIcon size={48} variant="app" />
        <ActivityIndicator color={Palette.text} />
        <PressableScale onPress={() => returnToCamera()}>
          <AppText variant="caption" muted>
            Back to camera
          </AppText>
        </PressableScale>
      </View>
    );
  }

  const rotatePreview = () => {
    setRotation((r) => (r + 90) % 360);
  };

  const exportUri = async () => uriWithRotation(uri, rotation);

  const handleRetake = () => {
    returnToCamera();
  };

  const handleSave = async () => {
    if (isSaving) {
      return;
    }
    setIsSaving(true);
    try {
      const out = await exportUri();
      await savePhotoToGallery(out);
      await hapticMedium();
      setSaveToastVisible(true);
    } finally {
      setIsSaving(false);
    }
  };

  const handleShare = () => {
    void (async () => {
      const out = await exportUri();
      await sharePhoto(out);
    })();
  };

  const handleDiscard = () => {
    returnToCamera();
  };

  return (
    <View style={styles.root}>
      <Toast
        visible={saveToastVisible}
        message="Saved to Photos"
        onDismiss={dismissSaveToast}
      />

      <ScreenEnter variant="fade" style={styles.enter}>
        <View style={styles.imageStage}>
          <Image
            source={{ uri }}
            style={[styles.photo, { transform: [{ rotate: `${rotation}deg` }] }]}
            contentFit="contain"
          />
        </View>

        <SafeAreaView style={styles.safe} edges={['top', 'left', 'right', 'bottom']}>
        <View style={styles.topRow}>
          <IconButton
            name="close"
            onPress={handleDiscard}
            accessibilityLabel="Discard and return to camera"
            variant="glass"
          />
          <View style={styles.topCenter}>
            <AppText variant="caption" muted>
              Result
            </AppText>
          </View>
          <IconButton
            name="sync-outline"
            onPress={rotatePreview}
            accessibilityLabel="Rotate photo"
            variant="glass"
          />
        </View>

        <BlurPill style={styles.actions}>
          <View style={styles.row}>
            <PressableScale style={styles.secondaryBtn} onPress={handleRetake}>
              <AppText variant="body" style={styles.btnText}>
                Retake
              </AppText>
            </PressableScale>
            <PressableScale
              style={[styles.primaryBtn, isSaving && styles.disabled]}
              onPress={handleSave}
              disabled={isSaving}>
              <AppText variant="body" style={styles.primaryBtnText}>
                {isSaving ? 'Saving…' : 'Save'}
              </AppText>
            </PressableScale>
          </View>
          <PressableScale style={styles.shareBtn} onPress={handleShare}>
            <AppText variant="body" style={styles.btnText}>
              Share
            </AppText>
          </PressableScale>
        </BlurPill>
        </SafeAreaView>
      </ScreenEnter>
    </View>
  );
}

const styles = StyleSheet.create({
  emptyState: {
    flex: 1,
    backgroundColor: Palette.bg,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Space.md,
  },
  root: {
    flex: 1,
    backgroundColor: '#000',
  },
  enter: {
    flex: 1,
  },
  imageStage: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photo: {
    width: '100%',
    height: '100%',
  },
  safe: {
    flex: 1,
    justifyContent: 'space-between',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Layout.screenPaddingX,
    paddingTop: Space.sm,
    gap: Layout.headerGap,
  },
  topCenter: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
  },
  actions: {
    marginHorizontal: Layout.dockMarginX,
    marginBottom: Layout.dockMarginBottom,
    padding: Space.md,
    gap: Space.sm,
    borderRadius: Radii.lg,
  },
  row: {
    flexDirection: 'row',
    gap: Space.sm,
  },
  secondaryBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: Radii.pill,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  primaryBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: Radii.pill,
    backgroundColor: Palette.text,
  },
  shareBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: Radii.pill,
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  btnText: {
    fontWeight: '600',
  },
  primaryBtnText: {
    color: Palette.bg,
    fontWeight: '700',
  },
  disabled: {
    opacity: 0.55,
  },
});
