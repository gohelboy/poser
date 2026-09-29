import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { ActivityIndicator, Alert, StyleSheet, View } from 'react-native';

import { AppBrandMark } from '@/components/AppBrandMark';
import { AppText } from '@/components/ui/AppText';
import { PressableScale } from '@/components/ui/PressableScale';
import { ScreenEnter } from '@/components/ui/ScreenEnter';
import { ScreenLayout } from '@/components/ui/ScreenLayout';
import { Layout } from '@/constants/layout';
import { Palette, Radii, Space } from '@/constants/poseguide-theme';
import { useAppRouter } from '@/hooks/use-app-router';
import { setCustomPoseReferenceUri } from '@/utils/custom-pose-reference';
import { pickPoseFromGallery } from '@/utils/pick-pose-from-gallery';

export default function ChoosePoseScreen() {
  const router = useAppRouter();
  const [picking, setPicking] = useState(false);

  const onFromPhotos = async () => {
    if (picking) {
      return;
    }
    setPicking(true);
    try {
      const result = await pickPoseFromGallery();
      if (result.ok) {
        setCustomPoseReferenceUri(result.uri);
        router.push('/custom-pose-preview');
        return;
      }
      if (result.reason === 'permission_denied') {
        Alert.alert(
          'Photo access',
          'Allow photo library access in Settings to use a picture as your pose reference.',
        );
      }
    } finally {
      setPicking(false);
    }
  };

  return (
    <ScreenLayout>
      <ScreenEnter>
        <View style={styles.body}>
          <View style={styles.hero}>
            <AppBrandMark showName={false} />
            <AppText variant="display" style={styles.title}>
              Choose pose
            </AppText>
            <AppText variant="subtitle" style={styles.sub}>
              Pick a reference for the camera overlay. Everything stays on your phone.
            </AppText>
          </View>

          <View style={styles.options}>
            <PressableScale
              onPress={() => router.push('/library')}
              style={styles.option}
              disabled={picking}>
              <View style={styles.optionIcon}>
                <Ionicons name="grid-outline" size={22} color={Palette.text} />
              </View>
              <View style={styles.optionText}>
                <AppText variant="body" style={styles.optionTitle}>
                  Built-in poses
                </AppText>
                <AppText variant="caption" muted>
                  Pick a reference photo
                </AppText>
              </View>
              <Ionicons name="chevron-forward" size={20} color={Palette.textTertiary} />
            </PressableScale>

            <PressableScale
              onPress={() => void onFromPhotos()}
              disabled={picking}
              style={[styles.option, picking && styles.optionDisabled]}>
              <View style={styles.optionIcon}>
                {picking ? (
                  <ActivityIndicator color={Palette.text} />
                ) : (
                  <Ionicons name="images-outline" size={22} color={Palette.text} />
                )}
              </View>
              <View style={styles.optionText}>
                <AppText variant="body" style={styles.optionTitle}>
                  From photos
                </AppText>
                <AppText variant="caption" muted>
                  Use any picture from your library
                </AppText>
              </View>
              <Ionicons name="chevron-forward" size={20} color={Palette.textTertiary} />
            </PressableScale>
          </View>
        </View>
      </ScreenEnter>
    </ScreenLayout>
  );
}

const styles = StyleSheet.create({
  body: {
    flex: 1,
    paddingHorizontal: Layout.screenPaddingX,
    paddingTop: Layout.browseContentTop,
    paddingBottom: Layout.screenPaddingBottom,
    justifyContent: 'space-between',
  },
  hero: {
    alignItems: 'center',
    gap: Space.md,
    paddingTop: Space.lg,
  },
  title: {
    fontSize: 34,
    lineHeight: 40,
    letterSpacing: -0.5,
    textAlign: 'center',
  },
  sub: {
    maxWidth: 320,
    textAlign: 'center',
  },
  options: {
    gap: Space.md,
    paddingBottom: Space.lg,
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Space.md,
    padding: Space.md,
    borderRadius: Radii.lg,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Layout.iconButtonBorder,
    backgroundColor: Palette.surface,
  },
  optionDisabled: {
    opacity: 0.7,
  },
  optionIcon: {
    width: 44,
    height: 44,
    borderRadius: Radii.sm,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  optionText: {
    flex: 1,
    gap: Space.xs,
  },
  optionTitle: {
    fontWeight: '600',
  },
});
