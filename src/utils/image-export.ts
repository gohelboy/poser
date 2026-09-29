import { manipulateAsync, SaveFormat } from 'expo-image-manipulator';

export async function uriWithRotation(uri: string, degrees: number): Promise<string> {
  const normalized = ((degrees % 360) + 360) % 360;
  if (normalized === 0) {
    return uri;
  }

  const result = await manipulateAsync(
    uri,
    [{ rotate: normalized }],
    { compress: 0.92, format: SaveFormat.JPEG },
  );
  return result.uri;
}
