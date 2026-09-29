import type { ImageSourcePropType } from 'react-native';

export type PoseCategoryId =
  | 'solo'
  | 'couple'
  | 'friends'
  | 'travel'
  | 'sitting'
  | 'street'
  | 'mirror';

export type Pose = {
  id: string;
  category: PoseCategoryId;
  title: string;
  description: string;
  image: ImageSourcePropType;
};

export type PoseCategory = {
  id: PoseCategoryId;
  title: string;
  subtitle: string;
  accent: string;
};
