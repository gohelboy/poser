import { memo } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';

import { PoserMascot } from '@/components/PoserMascot';
import { AppText } from '@/components/ui/AppText';
import { AppBranding } from '@/constants/app-branding';
import { Space } from '@/constants/poseguide-theme';

type Props = {
  style?: ViewStyle;
  iconSize?: number;
  showName?: boolean;
  subtitle?: string;
};

/** Hero branding: cartoon mascot + optional wordmark */
export const AppBrandMark = memo(function AppBrandMark({
  style,
  iconSize = AppBranding.iconTileSize,
  showName = true,
  subtitle,
}: Props) {
  return (
    <View style={[styles.wrap, style]}>
      <PoserMascot size={iconSize} layout="icon" showBackground showGhost showViewfinder />
      {showName ? (
        <AppText variant="label" style={styles.name}>
          {AppBranding.name}
        </AppText>
      ) : null}
      {subtitle ? (
        <AppText variant="subtitle" muted style={styles.subtitle}>
          {subtitle}
        </AppText>
      ) : null}
    </View>
  );
});

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    gap: Space.md,
  },
  name: {
    letterSpacing: 2,
  },
  subtitle: {
    textAlign: 'center',
    maxWidth: 300,
  },
});
