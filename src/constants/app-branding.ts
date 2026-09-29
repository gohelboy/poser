/** In-app branding assets (keep in sync with app.json icon / splash). */
export const AppBranding = {
  name: 'POSER',
  /** Cartoon mascot nickname — use in copy, motion, social */
  mascotName: 'Po',
  mascotTagline: 'Your pose buddy',
  /** Square app icon raster (1024) — store, web, native splash */
  icon: require('@/assets/images/icon.png'),
  /** Display size for icon tile in splash + headers (matches expo-splash-screen imageWidth) */
  iconTileSize: 92,
  iconCornerRadiusRatio: 0.223,
} as const;
