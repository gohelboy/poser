/** POSER cartoon mascot “Po” — shared paths/colors for vector + docs. */
export const PoMascotColors = {
  outline: '#1F1B18',
  skin: '#F4F0E8',
  ghost: '#E8C4A8',
  blush: '#FFB4A8',
  eyeWhite: '#FFFFFF',
  pupil: '#1A1A18',
} as const;

export const PoMascotStroke = {
  thick: 16,
  limb: 20,
  detail: 10,
  eye: 8,
} as const;

/** Filled body parts (drawn back → front). */
export const PoMascotBodyPaths = {
  leftLeg:
    'M452 636c-8 0-14 6-14 14l-12 98c-2 18 22 28 38 18l18-116c-2-8-10-14-30-14z',
  rightLeg:
    'M572 636c8 0 14 6 14 14l12 98c2 18-22 28-38 18l-18-116c2-8 10-14 30-14z',
  torso:
    'M428 476c0-14 168-14 168 0l-14 158c-6 28-142 28-148 0L428 476z',
  head: { cx: 512, cy: 348, r: 118 },
  leftHand: { cx: 378, cy: 598, r: 22 },
  rightHand: { cx: 676, cy: 408, r: 24 },
} as const;

export const PoMascotLimbPaths = {
  leftArm: 'M430 512c-42 18-58 52-58 88',
  rightArm: 'M594 508c52-12 88-62 108-108',
} as const;

export const PoMascotFace = {
  leftEye: { cx: 468, cy: 342, rx: 26, ry: 32 },
  rightEye: { cx: 556, cy: 342, rx: 26, ry: 32 },
  leftPupil: { cx: 476, cy: 350, r: 14 },
  rightPupil: { cx: 564, cy: 350, r: 14 },
  leftHighlight: { cx: 484, cy: 336, r: 7 },
  rightHighlight: { cx: 572, cy: 336, r: 7 },
  leftBlush: { cx: 438, cy: 378, r: 16 },
  rightBlush: { cx: 586, cy: 378, r: 16 },
  smile: 'M478 398c34 36 34 36 68 0',
} as const;

export const PoMascotViewfinder = [
  'M240 280h112M240 280v112',
  'M784 280h-112M784 280v112',
  'M240 744h112M240 744v-112',
  'M784 744h-112M784 744v-112',
] as const;

export const PoMascotGhostOffset = { x: 44, y: 60 } as const;
