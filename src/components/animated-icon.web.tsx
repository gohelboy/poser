import { StyleSheet, View } from 'react-native';

import { AppIcon } from '@/components/AppIcon';
import { AppBranding } from '@/constants/app-branding';
import { Palette } from '@/constants/poseguide-theme';

export function AnimatedSplashOverlay() {
  return (
    <View style={styles.splashOverlay}>
      <AppIcon size={AppBranding.iconTileSize} variant="app" accessibilityLabel={AppBranding.name} />
    </View>
  );
}

export function AnimatedIcon() {
  return (
    <View style={styles.iconContainer}>
      <AppIcon size={128} variant="app" accessibilityLabel={AppBranding.name} />
    </View>
  );
}

const styles = StyleSheet.create({
  splashOverlay: {
    ...StyleSheet.absoluteFill,
    backgroundColor: Palette.bg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 128,
    height: 128,
  },
});
