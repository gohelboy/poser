import * as Haptics from 'expo-haptics';
import { useFocusEffect } from 'expo-router';
import { useCallback, useRef, useState } from 'react';
import { Alert, Platform } from 'react-native';
import { useKeepAwake } from 'expo-keep-awake';
import {
  CommonResolutions,
  useCameraDevice,
  usePhotoOutput,
  type CameraPhotoOutput,
  type CameraRef,
} from 'react-native-vision-camera';

import type { VisionCameraSessionLike } from '@/types/camera-session';
import { nextFlashMode, type CameraFlashMode } from '@/types/camera-flash';
import { exposureBiasFromDrag, photoFilePathToUri } from '@/utils/camera-pro';

type Facing = 'front' | 'back';

export type VisionCameraSession = VisionCameraSessionLike & {
  cameraRef: React.RefObject<CameraRef | null>;
  photoOutput: CameraPhotoOutput;
  device: ReturnType<typeof useCameraDevice>;
};

export function useVisionCameraSession(): VisionCameraSession {
  useKeepAwake();
  const cameraRef = useRef<CameraRef>(null);
  const [facing, setFacing] = useState<Facing>('back');
  const [cameraReady, setCameraReady] = useState(false);
  const [isActive, setIsActive] = useState(true);
  const [isCapturing, setIsCapturing] = useState(false);
  const [mountError, setMountError] = useState<string | null>(null);
  const [shutterFlash, setShutterFlash] = useState(false);
  const [flashMode, setFlashMode] = useState<CameraFlashMode>('off');
  const [exposureBias, setExposureBias] = useState(0);
  const [focusIndicator, setFocusIndicator] = useState<{ x: number; y: number } | null>(
    null,
  );
  const exposureDragStart = useRef(0);
  const focusHideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const device = useCameraDevice(facing);
  const photoOutput = usePhotoOutput({
    targetResolution: CommonResolutions.HIGHEST_4_3,
    containerFormat: 'native',
    quality: 1,
    qualityPrioritization: 'quality',
  });

  const minExposureBias = device?.minExposureBias ?? -2;
  const maxExposureBias = device?.maxExposureBias ?? 2;

  useFocusEffect(
    useCallback(() => {
      setIsActive(true);
      setMountError(null);
      return () => {
        setIsActive(false);
        setCameraReady(false);
        if (focusHideTimer.current) {
          clearTimeout(focusHideTimer.current);
        }
      };
    }, []),
  );

  const flipCamera = useCallback(() => {
    setCameraReady(false);
    setExposureBias(0);
    setFocusIndicator(null);
    setFacing((prev) => (prev === 'back' ? 'front' : 'back'));
  }, []);

  const cycleFlash = useCallback(() => {
    setFlashMode((m) => nextFlashMode(m));
  }, []);

  const setFlashModeDirect = useCallback((mode: CameraFlashMode) => {
    setFlashMode(mode);
  }, []);

  const showFocusIndicator = useCallback((x: number, y: number) => {
    setFocusIndicator({ x, y });
    if (focusHideTimer.current) {
      clearTimeout(focusHideTimer.current);
    }
    focusHideTimer.current = setTimeout(() => {
      setFocusIndicator(null);
    }, 2200);
  }, []);

  const focusAt = useCallback(
    (x: number, y: number) => {
      if (!cameraRef.current || !cameraReady) {
        return;
      }
      showFocusIndicator(x, y);
      void cameraRef.current
        .focusTo({ x, y }, { responsiveness: 'snappy', adaptiveness: 'continuous' })
        .catch(() => {
          /* device may not support metering at point */
        });
      if (Platform.OS !== 'web') {
        void Haptics.selectionAsync();
      }
    },
    [cameraReady, showFocusIndicator],
  );

  const beginExposureDrag = useCallback(() => {
    exposureDragStart.current = exposureBias;
  }, [exposureBias]);

  const adjustExposureByDrag = useCallback(
    (translationY: number) => {
      const next = exposureBiasFromDrag(
        exposureDragStart.current,
        translationY,
        minExposureBias,
        maxExposureBias,
      );
      setExposureBias(next);
    },
    [minExposureBias, maxExposureBias],
  );

  const capturePhoto = useCallback(async (): Promise<string | null> => {
    if (isCapturing || !cameraReady || !photoOutput) {
      return null;
    }

    setIsCapturing(true);
    setShutterFlash(true);
    setTimeout(() => setShutterFlash(false), 120);

    try {
      if (Platform.OS !== 'web') {
        await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      }

      const captureFlash =
        flashMode === 'auto' ? 'auto' : flashMode === 'on' ? 'on' : 'off';
      const file = await photoOutput.capturePhotoToFile(
        { flashMode: captureFlash, enableShutterSound: true },
        {},
      );
      return photoFilePathToUri(file.filePath);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Could not take photo. Try again.';
      Alert.alert('Capture failed', message);
      return null;
    } finally {
      setIsCapturing(false);
    }
  }, [cameraReady, flashMode, isCapturing, photoOutput]);

  return {
    kind: 'vision',
    cameraRef,
    photoOutput,
    device,
    facing,
    cameraReady,
    setCameraReady,
    isActive,
    isCapturing,
    mountError,
    setMountError,
    shutterFlash,
    flipCamera,
    capturePhoto,
    exposureBias,
    focusAt,
    adjustExposureByDrag,
    beginExposureDrag,
    focusIndicator,
    minExposureBias,
    maxExposureBias,
    flashMode,
    setFlashMode: setFlashModeDirect,
    cycleFlash,
  };
}

/** Re-export for typing LiveCameraView without importing vision in Expo Go paths. */
export type { CameraRef };
