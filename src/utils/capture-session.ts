let capturedPhotoUri: string | null = null;
let capturedPoseId: string | null = null;

export function setCapturedPhotoUri(uri: string, poseId: string): void {
  capturedPhotoUri = uri;
  capturedPoseId = poseId;
}

export function getCapturedPhotoUri(): string | null {
  return capturedPhotoUri;
}

export function getCapturedPoseId(): string | null {
  return capturedPoseId;
}

export function clearCapturedPhotoUri(): void {
  capturedPhotoUri = null;
  capturedPoseId = null;
}
