import { useCallback, useMemo, useState, type ReactNode } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { CameraGrid } from '@/components/camera/CameraGrid';
import { CameraIconControl } from '@/components/camera/CameraIconControl';
import { CameraProGestures } from '@/components/camera/CameraProGestures';
import { CameraBottomDock } from '@/components/camera/CameraBottomDock';
import { CameraSettingsPanel } from '@/components/camera/CameraSettingsPanel';
import { OverlayControlsPanel } from '@/components/camera/OverlayControlsPanel';
import { CountdownOverlay } from '@/components/camera/CountdownOverlay';
import { FocusIndicator } from '@/components/camera/FocusIndicator';
import { CameraOverlay } from '@/components/CameraOverlay';
import { AppText } from '@/components/ui/AppText';
import { IconButton } from '@/components/ui/IconButton';
import { CameraShutterButton } from '@/components/camera/CameraShutterButton';
import { Layout } from '@/constants/layout';
import { DEFAULT_OVERLAY_OPACITY, Palette, Space } from '@/constants/poseguide-theme';
import { useAppRouter } from '@/hooks/use-app-router';
import { isExternalReference } from '@/utils/pose-reference-builders';
import type { PoseReference } from '@/types/pose-reference';
import {
  DEFAULT_OVERLAY_TRANSFORM,
  OVERLAY_SCALE_MAX,
  OVERLAY_SCALE_MIN,
  type OverlayTransform,
} from '@/types/overlay-transform';
import { setCapturedPhotoUri } from '@/utils/capture-session';
import type { CameraSession } from '@/types/camera-session';

type TimerSec = 0 | 3 | 5 | 10;

type Props = {
  poseReference: PoseReference;
  session: CameraSession;
  proCamera: boolean;
  cameraPreview: ReactNode;
};

export function CameraScreenContent({
  poseReference,
  session,
  proCamera,
  cameraPreview,
}: Props) {
  const router = useAppRouter();
  const insets = useSafeAreaInsets();
  const [overlayVisible, setOverlayVisible] = useState(true);
  const [overlayOpacity, setOverlayOpacity] = useState(DEFAULT_OVERLAY_OPACITY);
  const [overlayTransform, setOverlayTransform] = useState<OverlayTransform>(
    DEFAULT_OVERLAY_TRANSFORM,
  );
  const [overlayEditMode, setOverlayEditMode] = useState(false);
  const [gridVisible, setGridVisible] = useState(false);
  const [timerSec, setTimerSec] = useState<TimerSec>(0);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [overlayPanelOpen, setOverlayPanelOpen] = useState(false);
  const [cameraPanelOpen, setCameraPanelOpen] = useState(false);

  const {
    cameraReady,
    isCapturing,
    mountError,
    shutterFlash,
    flipCamera,
    capturePhoto,
    focusAt,
    adjustExposureByDrag,
    beginExposureDrag,
    focusIndicator,
    exposureBias,
    flashMode,
    setFlashMode,
  } = session;

  const cameraSettingsActive = gridVisible || timerSec > 0 || flashMode !== 'off';
  const overlayTuned =
    !overlayVisible ||
    overlayOpacity !== DEFAULT_OVERLAY_OPACITY ||
    overlayEditMode ||
    overlayTransform.flipped ||
    overlayTransform.scale !== DEFAULT_OVERLAY_TRANSFORM.scale ||
    overlayTransform.rotationDeg !== 0 ||
    overlayTransform.translateX !== 0 ||
    overlayTransform.translateY !== 0;
  const overlaySettingsActive = overlayTuned;

  const toggleOverlayPanel = () => {
    setOverlayPanelOpen((open) => {
      if (!open) {
        setCameraPanelOpen(false);
      }
      return !open;
    });
  };

  const toggleCameraPanel = () => {
    setCameraPanelOpen((open) => {
      if (!open) {
        setOverlayPanelOpen(false);
      }
      return !open;
    });
  };

  const patchTransform = useCallback((patch: Partial<OverlayTransform>) => {
    setOverlayTransform((t) => ({ ...t, ...patch }));
  }, []);

  const resetOverlayTransform = useCallback(() => {
    setOverlayTransform(DEFAULT_OVERLAY_TRANSFORM);
    setOverlayEditMode(false);
  }, []);

  const nudgeOverlayScale = useCallback((delta: number) => {
    setOverlayTransform((t) => {
      const scale = Math.min(OVERLAY_SCALE_MAX, Math.max(OVERLAY_SCALE_MIN, t.scale + delta));
      return { ...t, scale };
    });
  }, []);

  const flipOverlay = useCallback(() => {
    setOverlayTransform((t) => ({ ...t, flipped: !t.flipped }));
  }, []);

  const rotateOverlay90 = useCallback(() => {
    setOverlayTransform((t) => ({ ...t, rotationDeg: (t.rotationDeg + 90) % 360 }));
  }, []);

  const handleOverlayVisibleChange = useCallback((visible: boolean) => {
    setOverlayVisible(visible);
    if (!visible) {
      setOverlayEditMode(false);
    }
  }, []);

  const runCapture = useCallback(async () => {
    const uri = await capturePhoto();
    if (uri) {
      setCapturedPhotoUri(uri, poseReference.id);
      router.push('/preview');
    }
  }, [capturePhoto, poseReference.id, router]);

  const onShutter = useCallback(() => {
    if (isCapturing || !cameraReady || countdown != null) {
      return;
    }
    if (timerSec === 0) {
      void runCapture();
      return;
    }
    let remaining = timerSec;
    setCountdown(remaining);
    const id = setInterval(() => {
      remaining -= 1;
      if (remaining <= 0) {
        clearInterval(id);
        setCountdown(null);
        void runCapture();
      } else {
        setCountdown(remaining);
      }
    }, 1000);
  }, [cameraReady, countdown, isCapturing, runCapture, timerSec]);

  const minBias = session.kind === 'vision' ? session.minExposureBias : 0;
  const maxBias = session.kind === 'vision' ? session.maxExposureBias : 0;

  const panelExpanded = overlayPanelOpen || cameraPanelOpen;

  const liveExtension = useMemo(() => {
    if (overlayPanelOpen) {
      return (
        <OverlayControlsPanel
          overlayVisible={overlayVisible}
          onOverlayVisibleChange={handleOverlayVisibleChange}
          overlayOpacity={overlayOpacity}
          onOverlayOpacityChange={setOverlayOpacity}
          editMode={overlayEditMode}
          onEditModeChange={setOverlayEditMode}
          onFlip={flipOverlay}
          onRotate={rotateOverlay90}
          onZoomIn={() => nudgeOverlayScale(0.08)}
          onZoomOut={() => nudgeOverlayScale(-0.08)}
          onReset={resetOverlayTransform}
        />
      );
    }
    if (cameraPanelOpen) {
      return (
        <CameraSettingsPanel
          gridVisible={gridVisible}
          onGridVisibleChange={setGridVisible}
          timerSec={timerSec}
          onTimerSecChange={setTimerSec}
          flashMode={flashMode}
          onFlashModeChange={setFlashMode}
        />
      );
    }
    return null;
  }, [
    cameraPanelOpen,
    flashMode,
    gridVisible,
    handleOverlayVisibleChange,
    flipOverlay,
    nudgeOverlayScale,
    overlayEditMode,
    overlayOpacity,
    overlayPanelOpen,
    overlayVisible,
    resetOverlayTransform,
    rotateOverlay90,
    setFlashMode,
    timerSec,
  ]);

  return (
    <View style={styles.container}>
      {cameraPreview}

      <CameraGrid visible={gridVisible} />

      <CameraOverlay
        reference={poseReference}
        opacity={overlayOpacity}
        visible={overlayVisible}
        transform={overlayTransform}
        editMode={overlayEditMode}
        onTransformChange={patchTransform}
      />

      <CameraProGestures
        enabled={proCamera && cameraReady && !overlayEditMode}
        onFocus={focusAt}
        onBeginExposureDrag={beginExposureDrag}
        onExposureDrag={adjustExposureByDrag}
      />

      {focusIndicator && proCamera ? (
        <FocusIndicator
          x={focusIndicator.x}
          y={focusIndicator.y}
          exposureBias={exposureBias}
          minBias={minBias}
          maxBias={maxBias}
        />
      ) : null}

      <CountdownOverlay seconds={countdown} />

      {shutterFlash ? <View style={styles.flash} pointerEvents="none" /> : null}

      {!cameraReady && !mountError ? (
        <View style={styles.loadingCamera}>
          <ActivityIndicator color={Palette.text} />
          <AppText variant="caption" muted>
            Opening camera…
          </AppText>
        </View>
      ) : null}

      {mountError ? (
        <View style={styles.loadingCamera}>
          <AppText variant="body" style={{ textAlign: 'center' }}>
            {mountError}
          </AppText>
          <Pressable onPress={() => router.back()}>
            <AppText variant="caption" muted>
              Go back
            </AppText>
          </Pressable>
        </View>
      ) : null}

      <SafeAreaView style={styles.uiLayer} pointerEvents="box-none" edges={['left', 'right']}>
        <View style={[styles.topBar, { paddingTop: Math.max(insets.top, Space.sm) }]}>
          <IconButton
            name="close"
            onPress={() => router.back()}
            accessibilityLabel="Close camera"
            variant="glass"
          />
          <View style={styles.titleWrap}>
            <AppText variant="caption" muted>
              Pose
            </AppText>
            <AppText variant="body" style={styles.poseTitle} numberOfLines={1}>
              {poseReference.title}
            </AppText>
          </View>
          <View style={styles.topSpacer} />
        </View>

        <View pointerEvents="box-none" style={styles.bottomAnchor}>
          <CameraBottomDock
            bottomInset={insets.bottom}
            extension={panelExpanded ? liveExtension : null}
            controls={
              <View style={styles.controlsRow}>
                <View style={styles.toolGroup}>
                  <CameraIconControl
                    variant="dock"
                    name="images-outline"
                    onPress={() =>
                      router.push(isExternalReference(poseReference) ? '/' : '/library')
                    }
                    accessibilityLabel="Browse poses"
                  />
                  <CameraIconControl
                    variant="dock"
                    name="layers-outline"
                    active={overlaySettingsActive || overlayPanelOpen}
                    onPress={toggleOverlayPanel}
                    accessibilityLabel="Overlay settings"
                  />
                </View>

                <View style={styles.shutterSlot}>
                  <CameraShutterButton
                    disabled={isCapturing || !cameraReady}
                    onPress={onShutter}
                  />
                </View>

                <View style={styles.toolGroup}>
                  <CameraIconControl
                    variant="dock"
                    name="options-outline"
                    active={cameraSettingsActive || cameraPanelOpen}
                    onPress={toggleCameraPanel}
                    accessibilityLabel="Camera settings"
                  />
                  <CameraIconControl
                    variant="dock"
                    name="camera-reverse-outline"
                    onPress={flipCamera}
                    accessibilityLabel="Flip front or back camera"
                  />
                </View>
              </View>
            }
          />
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  uiLayer: {
    flex: 1,
    justifyContent: 'space-between',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Layout.screenPaddingX,
    paddingTop: Space.sm,
    gap: Layout.headerGap,
  },
  titleWrap: {
    flex: 1,
    alignItems: 'center',
  },
  topSpacer: {
    width: Layout.iconButtonSize,
  },
  poseTitle: {
    fontWeight: '600',
  },
  bottomAnchor: {
    justifyContent: 'flex-end',
    width: '100%',
  },
  controlsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 72,
  },
  toolGroup: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-evenly',
  },
  shutterSlot: {
    width: 80,
    alignItems: 'center',
    justifyContent: 'center',
  },
  flash: {
    ...StyleSheet.absoluteFill,
    backgroundColor: Palette.shutterFlash,
  },
  loadingCamera: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Space.sm,
    backgroundColor: 'rgba(0,0,0,0.25)',
  },
});
