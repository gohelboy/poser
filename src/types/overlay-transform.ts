export const OVERLAY_SCALE_MIN = 0.55;
export const OVERLAY_SCALE_MAX = 2.5;

export type OverlayTransform = {
  scale: number;
  translateX: number;
  translateY: number;
  rotationDeg: number;
  flipped: boolean;
};

export const DEFAULT_OVERLAY_TRANSFORM: OverlayTransform = {
  scale: 1,
  translateX: 0,
  translateY: 0,
  rotationDeg: 0,
  flipped: false,
};
