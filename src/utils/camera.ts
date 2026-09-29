import { useCameraPermissions } from 'expo-camera';

export function usePoseCameraPermissions() {
  const [permission, requestPermission] = useCameraPermissions();
  return { permission, requestPermission };
}
