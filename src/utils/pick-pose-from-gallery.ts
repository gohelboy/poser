import * as ImagePicker from 'expo-image-picker';

export type PickPoseResult =
  | { ok: true; uri: string }
  | { ok: false; reason: 'cancelled' | 'permission_denied' };

/** Opens the system photo picker; returns a local file URI only. */
export async function pickPoseFromGallery(): Promise<PickPoseResult> {
  const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (!permission.granted) {
    return { ok: false, reason: 'permission_denied' };
  }

  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ['images'],
    allowsEditing: false,
    quality: 1,
    exif: false,
  });

  if (result.canceled || !result.assets[0]?.uri) {
    return { ok: false, reason: 'cancelled' };
  }

  return { ok: true, uri: result.assets[0].uri };
}
