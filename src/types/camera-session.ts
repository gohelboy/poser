import type { RefObject } from 'react';

import type { CameraFlashMode } from '@/types/camera-flash';

type Facing = 'front' | 'back';

export type BaseCameraSession = {
  facing: Facing;
  cameraReady: boolean;
  setCameraReady: (ready: boolean) => void;
  isActive: boolean;
  isCapturing: boolean;
  mountError: string | null;
  setMountError: (message: string | null) => void;
  shutterFlash: boolean;
  flipCamera: () => void;
  capturePhoto: () => Promise<string | null>;
  exposureBias: number;
  focusAt: (x: number, y: number) => void;
  adjustExposureByDrag: (translationY: number) => void;
  beginExposureDrag: () => void;
  focusIndicator: { x: number; y: number } | null;
  flashMode: CameraFlashMode;
  setFlashMode: (mode: CameraFlashMode) => void;
  cycleFlash: () => void;
  cameraRef: RefObject<unknown>;
};

export type ExpoCameraSession = BaseCameraSession & {
  kind: 'expo';
};

export type VisionCameraSessionLike = BaseCameraSession & {
  kind: 'vision';
  minExposureBias: number;
  maxExposureBias: number;
};

export type CameraSession = ExpoCameraSession | VisionCameraSessionLike;
