export type CameraFlashMode = 'off' | 'on' | 'auto';

export function nextFlashMode(mode: CameraFlashMode): CameraFlashMode {
  if (mode === 'off') {
    return 'on';
  }
  if (mode === 'on') {
    return 'auto';
  }
  return 'off';
}

export function flashIconName(mode: CameraFlashMode): 'flash-off' | 'flash' | 'flash-outline' {
  if (mode === 'on') {
    return 'flash';
  }
  if (mode === 'auto') {
    return 'flash-outline';
  }
  return 'flash-off';
}
