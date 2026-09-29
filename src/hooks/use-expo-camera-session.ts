import { CameraView } from 'expo-camera';
import * as Haptics from 'expo-haptics';
import { useFocusEffect } from 'expo-router';
import { useCallback, useRef, useState } from 'react';
import { Alert, Platform } from 'react-native';
import { useKeepAwake } from 'expo-keep-awake';

import { nextFlashMode, type CameraFlashMode } from '@/types/camera-flash';
import type { ExpoCameraSession as ExpoCameraSessionType } from '@/types/camera-session';

type Facing = 'front' | 'back';

export type ExpoCameraSession = ExpoCameraSessionType & {
  cameraRef: React.RefObject<CameraView | null>;
};

export function useExpoCameraSession(): ExpoCameraSession {
  useKeepAwake();
  const cameraRef = useRef<CameraView>(null);
  const [facing, setFacing] = useState<Facing>('back');
  const [cameraReady, setCameraReady] = useState(false);
  const [isActive, setIsActive] = useState(true);
  const [isCapturing, setIsCapturing] = useState(false);
  const [mountError, setMountError] = useState<string | null>(null);
  const [shutterFlash, setShutterFlash] = useState(false);
  const [flashMode, setFlashMode] = useState<CameraFlashMode>('off');

  useFocusEffect(
    useCallback(() => {
      setIsActive(true);
      setMountError(null);
      return () => {
        setIsActive(false);
        setCameraReady(false);
      };
    }, []),
  );

  const flipCamera = useCallback(() => {
    setCameraReady(false);
    setFacing((prev) => (prev === 'back' ? 'front' : 'back'));
  }, []);

  const cycleFlash = useCallback(() => {
    setFlashMode((m) => nextFlashMode(m));
  }, []);

  const setFlashModeDirect = useCallback((mode: CameraFlashMode) => {
    setFlashMode(mode);
  }, []);

  const capturePhoto = useCallback(async (): Promise<string | null> => {
    if (!cameraRef.current || isCapturing || !cameraReady) {
      return null;
    }

    setIsCapturing(true);
    setShutterFlash(true);
    setTimeout(() => setShutterFlash(false), 120);

    try {
      if (Platform.OS !== 'web') {
        await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      }

      const photo = await cameraRef.current.takePictureAsync({
        quality: 1,
        skipProcessing: Platform.OS === 'android',
      });

      if (!photo?.uri) {
        throw new Error('No photo URI returned');
      }
      return photo.uri;
    } catch (error) {
      const message =
        error instanceof Error ? error.message : 'Could not take photo. Try again.';
      Alert.alert('Capture failed', message);
      return null;
    } finally {
      setIsCapturing(false);
    }
  }, [cameraReady, isCapturing]);

  const noopFocus = useCallback((_x: number, _y: number) => {}, []);
  const noopDrag = useCallback((_translationY: number) => {}, []);
  const noopBeginDrag = useCallback(() => {}, []);

  return {
    kind: 'expo',
    cameraRef,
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
    exposureBias: 0,
    focusAt: noopFocus,
    adjustExposureByDrag: noopDrag,
    beginExposureDrag: noopBeginDrag,
    focusIndicator: null,
    flashMode,
    setFlashMode: setFlashModeDirect,
    cycleFlash,
  };
}
