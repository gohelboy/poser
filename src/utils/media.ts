import * as Sharing from 'expo-sharing';
import { Alert, Platform } from 'react-native';

import * as MediaLibrary from 'expo-media-library/legacy';

async function trySaveToLibrary(uri: string): Promise<void> {
  await MediaLibrary.saveToLibraryAsync(uri);
}

function promptShareFallback(uri: string, title: string, message: string): void {
  Alert.alert(title, message, [
    { text: 'Share', onPress: () => void sharePhoto(uri) },
    { text: 'OK', style: 'cancel' },
  ]);
}

/**
 * iOS may need add-only library permission before the first save.
 * Android (incl. Expo Go): do NOT call requestPermissionsAsync — Expo Go's
 * media-library module defaults to AUDIO granular permission and crashes.
 */
async function ensureIosSavePermission(): Promise<boolean> {
  if (Platform.OS !== 'ios') {
    return true;
  }

  try {
    const current = await MediaLibrary.getPermissionsAsync(true);
    if (current.status === 'granted') {
      return true;
    }
    const next = await MediaLibrary.requestPermissionsAsync(true);
    return next.status === 'granted';
  } catch {
    return false;
  }
}

export async function savePhotoToGallery(uri: string): Promise<boolean> {
  try {
    if (Platform.OS === 'ios') {
      const allowed = await ensureIosSavePermission();
      if (!allowed) {
        promptShareFallback(
          uri,
          'Permission needed',
          'Allow photo library access to save, or use Share.',
        );
        return false;
      }
    }

    await trySaveToLibrary(uri);
    Alert.alert('Saved', 'Your photo was saved to the gallery.');
    return true;
  } catch {
    if (Platform.OS === 'android') {
      promptShareFallback(
        uri,
        'Save from Share (recommended in Expo Go)',
        'Gallery save needs a development build on some Android devices. Share your photo and tap Save to Gallery in your gallery or files app.',
      );
      return false;
    }

    promptShareFallback(
      uri,
      'Save failed',
      'Could not save to the gallery. Try Share instead.',
    );
    return false;
  }
}

export async function sharePhoto(uri: string): Promise<boolean> {
  const available = await Sharing.isAvailableAsync();
  if (!available) {
    Alert.alert('Sharing unavailable', 'Sharing is not supported on this device.');
    return false;
  }

  try {
    await Sharing.shareAsync(uri, {
      mimeType: 'image/jpeg',
      dialogTitle: 'Share your photo',
      UTI: Platform.OS === 'ios' ? 'public.jpeg' : undefined,
    });
    return true;
  } catch {
    Alert.alert('Share cancelled', 'Sharing was cancelled or failed.');
    return false;
  }
}
