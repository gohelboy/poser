import type { PoseCategory } from '@/types/pose';

export const categories: PoseCategory[] = [
  {
    id: 'solo',
    title: 'Solo',
    subtitle: 'Confident shots on your own',
    accent: '#7C9CFF',
  },
  {
    id: 'couple',
    title: 'Couple',
    subtitle: 'Natural chemistry, less awkward',
    accent: '#FF8FAB',
  },
  {
    id: 'friends',
    title: 'Friends',
    subtitle: 'Group energy without the chaos',
    accent: '#7DFFB2',
  },
  {
    id: 'travel',
    title: 'Travel',
    subtitle: 'Landmarks without the stiff pose',
    accent: '#FFD166',
  },
  {
    id: 'sitting',
    title: 'Sitting',
    subtitle: 'Relaxed posture that still pops',
    accent: '#C9A0FF',
  },
  {
    id: 'street',
    title: 'Street',
    subtitle: 'Urban motion and attitude',
    accent: '#FF9F6B',
  },
  {
    id: 'mirror',
    title: 'Mirror Selfie',
    subtitle: 'Full-body checks that work',
    accent: '#6EE7FF',
  },
];

export function getCategoryById(id: string): PoseCategory | undefined {
  return categories.find((c) => c.id === id);
}
