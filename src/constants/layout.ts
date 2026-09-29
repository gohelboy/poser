import { Palette, Radii, Space } from '@/constants/poseguide-theme';

/** Shared layout tokens — match camera screen chrome. */
export const Layout = {
  screenPaddingX: Space.md,
  screenPaddingBottom: Space.xl,
  browseContentTop: Space.sm,
  sectionHeaderBottom: Space.md,
  sectionBlockTop: Space.lg,
  searchBarHeight: 48,
  fieldBg: 'rgba(255,255,255,0.06)',
  fieldBorder: 'rgba(255,255,255,0.08)',
  categoryCardAspect: 4 / 5,
  poseGridAspect: 3 / 4,
  iconButtonSize: 44,
  iconSize: 22,
  headerGap: Space.sm,
  dockMarginX: Space.md,
  dockMarginBottom: Space.sm,
  cardGap: Space.md,
  /** FlatList row height (card + separator) for fixed-aspect browse lists. */
  browseListRowHeight(screenWidth: number): number {
    const cardWidth = screenWidth - Space.md * 2;
    return cardWidth / Layout.categoryCardAspect + Space.md;
  },
  /** Bottom scrim on browse cards */
  cardScrim: ['transparent', 'rgba(5,5,6,0.55)', 'rgba(5,5,6,0.92)'] as const,
  cardScrimLocations: [0.2, 0.65, 1] as const,
  cardScrimCompact: ['transparent', 'rgba(5,5,6,0.88)'] as const,
  gradientTop: ['rgba(0,0,0,0.55)', 'transparent'] as const,
  gradientBottom: ['transparent', 'rgba(0,0,0,0.65)'] as const,
  iconButtonBg: 'rgba(0,0,0,0.35)',
  iconButtonBgSolid: Palette.surface,
  iconButtonBorder: Palette.stroke,
  iconButtonRadius: Radii.pill,
} as const;
