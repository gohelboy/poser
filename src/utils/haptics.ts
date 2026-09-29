import * as Haptics from 'expo-haptics';
import { Platform } from 'react-native';

let enabled = Platform.OS !== 'web';

/** Disable haptics (e.g. tests). */
export function setHapticsEnabled(value: boolean) {
  enabled = value;
}

export async function hapticLight() {
  if (!enabled) {
    return;
  }
  try {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  } catch {
    // Expo Go / simulator may reject haptics
  }
}

export async function hapticSelection() {
  if (!enabled) {
    return;
  }
  try {
    await Haptics.selectionAsync();
  } catch {
    // ignore
  }
}

export async function hapticMedium() {
  if (!enabled) {
    return;
  }
  try {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  } catch {
    // ignore
  }
}
