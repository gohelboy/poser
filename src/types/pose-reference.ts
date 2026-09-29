export type PoseReferenceSource = 'builtin' | 'gallery';

export type PoseReferenceMetadata = {
  category?: string;
  description?: string;
};

/** Single shape the camera overlay consumes — source-agnostic. */
export type PoseReference = {
  id: string;
  imageUri: string;
  source: PoseReferenceSource;
  title: string;
  metadata?: PoseReferenceMetadata;
};
