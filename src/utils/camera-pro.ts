import Constants from 'expo-constants';
import { Platform } from 'react-native';

/** Expo Go does not include the Vision Camera native module. */
export function isExpoGo(): boolean {
  return Constants.appOwnership === 'expo' || Constants.expoVersion != null;
}

export function photoFilePathToUri(filePath: string): string {
  if (filePath.startsWith('file://')) {
    return filePath;
  }
  const normalized =
    Platform.OS === 'windows'
      ? filePath.replace(/\\/g, '/')
      : filePath;
  return `file://${normalized}`;
}

/** Map vertical drag (px) to exposure bias using device range. */
export function exposureBiasFromDrag(
  startBias: number,
  translationY: number,
  minBias: number,
  maxBias: number,
  dragSpanPx = 160,
): number {
  const range = maxBias - minBias;
  if (range <= 0 || dragSpanPx <= 0) {
    return startBias;
  }
  const delta = (-translationY / dragSpanPx) * range;
  return Math.min(maxBias, Math.max(minBias, startBias + delta));
}
