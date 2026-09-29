let customPoseReferenceUri: string | null = null;

export function setCustomPoseReferenceUri(uri: string): void {
  customPoseReferenceUri = uri;
}

export function getCustomPoseReferenceUri(): string | null {
  return customPoseReferenceUri;
}

export function clearCustomPoseReferenceUri(): void {
  customPoseReferenceUri = null;
}
