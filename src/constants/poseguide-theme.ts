export const Palette = {
  bg: '#050506',
  bgElevated: '#0E0E10',
  surface: '#141418',
  surfaceHover: '#1A1A20',
  stroke: 'rgba(255,255,255,0.08)',
  strokeStrong: 'rgba(255,255,255,0.14)',
  text: '#FAFAFA',
  textSecondary: 'rgba(250,250,250,0.62)',
  textTertiary: 'rgba(250,250,250,0.38)',
  accent: '#F4F0E8',
  accentWarm: '#E8C4A8',
  danger: '#FF6B6B',
  captureRing: '#FFFFFF',
  captureCore: '#F5F5F5',
  shutterFlash: 'rgba(255,255,255,0.92)',
} as const;

/** @deprecated use Palette */
export const PoseGuideColors = {
  background: Palette.bg,
  surface: Palette.surface,
  surfaceElevated: Palette.bgElevated,
  border: Palette.stroke,
  text: Palette.text,
  textMuted: Palette.textSecondary,
  accent: Palette.accent,
  captureRing: Palette.captureRing,
  captureFill: Palette.captureCore,
  danger: Palette.danger,
} as const;

export const Radii = {
  sm: 12,
  md: 18,
  lg: 24,
  xl: 32,
  pill: 999,
} as const;

export const PoseGuideRadii = {
  card: Radii.lg,
  pill: Radii.pill,
} as const;

export const Space = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
} as const;

export const Typography = {
  display: 'Fraunces_600SemiBold',
  displayBold: 'Fraunces_700Bold',
  body: 'DMSans_400Regular',
  bodyMedium: 'DMSans_500Medium',
  bodySemi: 'DMSans_600SemiBold',
  bodyBold: 'DMSans_700Bold',
} as const;

export const DEFAULT_OVERLAY_OPACITY = 0.35;
