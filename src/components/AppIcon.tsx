import { memo } from 'react';
import { type ViewStyle } from 'react-native';

import { PoserMascot, type PoserMascotLayout } from '@/components/PoserMascot';
import { AppBranding } from '@/constants/app-branding';

type Props = {
  /** Square edge length in points */
  size?: number;
  style?: ViewStyle;
  /** app/mascot = full store icon tile; avatar = face sticker; splash = same as app (legacy) */
  variant?: 'app' | 'splash' | 'mascot' | 'avatar';
  accessibilityLabel?: string;
};

function layoutForVariant(variant: Props['variant']): PoserMascotLayout {
  switch (variant) {
    case 'avatar':
      return 'avatar';
    case 'app':
    case 'mascot':
    case 'splash':
    default:
      return 'icon';
  }
}

/** Store app icon tile — same look on splash, headers, and loading states. */
export const AppIcon = memo(function AppIcon({
  size = AppBranding.iconTileSize,
  style,
  variant = 'app',
  accessibilityLabel = AppBranding.name,
}: Props) {
  const layout = layoutForVariant(variant);
  return (
    <PoserMascot
      size={size}
      style={style}
      layout={layout}
      showBackground={layout !== 'avatar'}
      showGhost
      showViewfinder
      accessibilityLabel={accessibilityLabel}
    />
  );
});
