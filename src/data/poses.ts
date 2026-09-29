import type { Pose, PoseCategoryId } from '@/types/pose';

export const poses: Pose[] = [
  {
    id: 'solo-001',
    category: 'solo',
    title: 'Casual Wall Lean',
    description:
      'Lean against the wall with one shoulder and keep one leg slightly forward.',
    image: require('@/assets/poses/solo/casual-wall-lean.jpg'),
  },
  {
    id: 'solo-002',
    category: 'solo',
    title: 'Hands in Pockets',
    description: 'Relax your shoulders and leave one hand casually in a pocket.',
    image: require('@/assets/poses/solo/hands-in-pockets.jpg'),
  },
  {
    id: 'solo-003',
    category: 'solo',
    title: 'Looking Away',
    description: 'Turn your gaze off-camera for a candid, editorial feel.',
    image: require('@/assets/poses/solo/looking-away.jpg'),
  },
  {
    id: 'solo-004',
    category: 'solo',
    title: 'Walking Toward',
    description: 'Take a slow step toward the camera with soft eye contact.',
    image: require('@/assets/poses/solo/walking-toward.jpg'),
  },
  {
    id: 'solo-005',
    category: 'solo',
    title: 'Chin Touch',
    description: 'Lightly touch your chin and keep your elbow close to your body.',
    image: require('@/assets/poses/solo/chin-touch.jpg'),
  },
  {
    id: 'solo-006',
    category: 'solo',
    title: 'Crossed Arms',
    description: 'Cross arms loosely — avoid squeezing tight or hunching.',
    image: require('@/assets/poses/solo/crossed-arms.jpg'),
  },
  {
    id: 'couple-001',
    category: 'couple',
    title: 'Forehead Touch',
    description: 'Lean foreheads together and soften your gaze downward.',
    image: require('@/assets/poses/couple/forehead-touch.jpg'),
  },
  {
    id: 'couple-002',
    category: 'couple',
    title: 'Hand Hold Walk',
    description: 'Hold hands and walk in sync, looking at each other mid-step.',
    image: require('@/assets/poses/couple/hand-hold-walk.jpg'),
  },
  {
    id: 'couple-003',
    category: 'couple',
    title: 'Back Hug',
    description: 'One person wraps from behind; both look toward the light.',
    image: require('@/assets/poses/couple/back-hug.jpg'),
  },
  {
    id: 'couple-004',
    category: 'couple',
    title: 'Laugh Together',
    description: 'Share a genuine laugh — eyes can close naturally.',
    image: require('@/assets/poses/couple/laugh-together.jpg'),
  },
  {
    id: 'couple-005',
    category: 'couple',
    title: 'Side by Side',
    description: 'Stand close, hips aligned, with relaxed posture.',
    image: require('@/assets/poses/couple/side-by-side.jpg'),
  },
  {
    id: 'couple-006',
    category: 'couple',
    title: 'Dip Pose',
    description: 'Classic dip with a supportive hand on the back — keep it playful.',
    image: require('@/assets/poses/couple/dip-pose.jpg'),
  },
  {
    id: 'friends-001',
    category: 'friends',
    title: 'Group Lean',
    description: 'Lean inward as a group so everyone stays in frame.',
    image: require('@/assets/poses/friends/group-lean.jpg'),
  },
  {
    id: 'friends-002',
    category: 'friends',
    title: 'Jump Shot',
    description: 'Jump on the count of three — bend knees on landing.',
    image: require('@/assets/poses/friends/jump-shot.jpg'),
  },
  {
    id: 'friends-003',
    category: 'friends',
    title: 'Arms Around',
    description: 'Wrap arms around shoulders; stagger heights if needed.',
    image: require('@/assets/poses/friends/arms-around.jpg'),
  },
  {
    id: 'friends-004',
    category: 'friends',
    title: 'Candid Laugh',
    description: 'Look at each other, not the camera, for an easy candid vibe.',
    image: require('@/assets/poses/friends/candid-laugh.jpg'),
  },
  {
    id: 'friends-005',
    category: 'friends',
    title: 'Walking Away',
    description: 'Walk away from camera together, glancing back once.',
    image: require('@/assets/poses/friends/walking-away.jpg'),
  },
  {
    id: 'friends-006',
    category: 'friends',
    title: 'Huddle',
    description: 'Tight circle with heads slightly tilted toward center.',
    image: require('@/assets/poses/friends/huddle.jpg'),
  },
  {
    id: 'travel-001',
    category: 'travel',
    title: 'Scenic Point',
    description: 'Stand off-center and let the landscape breathe in frame.',
    image: require('@/assets/poses/travel/scenic-point.jpg'),
  },
  {
    id: 'travel-002',
    category: 'travel',
    title: 'Backpack Look',
    description: 'Glance over your shoulder with backpack straps visible.',
    image: require('@/assets/poses/travel/backpack-look.jpg'),
  },
  {
    id: 'travel-003',
    category: 'travel',
    title: 'Stair Sit',
    description: 'Sit on steps with one knee up and elbows relaxed.',
    image: require('@/assets/poses/travel/stair-sit.jpg'),
  },
  {
    id: 'travel-004',
    category: 'travel',
    title: 'Bridge Walk',
    description: 'Mid-stride on a bridge with leading lines behind you.',
    image: require('@/assets/poses/travel/bridge-walk.jpg'),
  },
  {
    id: 'travel-005',
    category: 'travel',
    title: 'Sunset Silhouette',
    description: 'Profile toward the sun; expose for the sky.',
    image: require('@/assets/poses/travel/sunset-silhouette.jpg'),
  },
  {
    id: 'travel-006',
    category: 'travel',
    title: 'Map Pose',
    description: 'Hold a map or phone loosely at chest height.',
    image: require('@/assets/poses/travel/map-pose.jpg'),
  },
  {
    id: 'sitting-001',
    category: 'sitting',
    title: 'Bench Chill',
    description: 'Sit back on a bench, one arm along the backrest.',
    image: require('@/assets/poses/sitting/bench-chill.jpg'),
  },
  {
    id: 'sitting-002',
    category: 'sitting',
    title: 'Floor Sit',
    description: 'Sit on the ground with knees bent to one side.',
    image: require('@/assets/poses/sitting/floor-sit.jpg'),
  },
  {
    id: 'sitting-003',
    category: 'sitting',
    title: 'Steps Perch',
    description: 'Perch on steps with elbows on knees, chin up slightly.',
    image: require('@/assets/poses/sitting/steps-perch.jpg'),
  },
  {
    id: 'sitting-004',
    category: 'sitting',
    title: 'Chair Lean',
    description: 'Lean forward in a chair with forearms on thighs.',
    image: require('@/assets/poses/sitting/chair-lean.jpg'),
  },
  {
    id: 'sitting-005',
    category: 'sitting',
    title: 'Cross-legged',
    description: 'Cross legs comfortably; keep spine tall.',
    image: require('@/assets/poses/sitting/cross-legged.jpg'),
  },
  {
    id: 'sitting-006',
    category: 'sitting',
    title: 'Cafe Table',
    description: 'Hands around a cup, gaze out the window.',
    image: require('@/assets/poses/sitting/cafe-table.jpg'),
  },
  {
    id: 'street-001',
    category: 'street',
    title: 'Mid-stride',
    description: 'Capture mid-step with arms naturally swinging.',
    image: require('@/assets/poses/street/mid-stride.jpg'),
  },
  {
    id: 'street-002',
    category: 'street',
    title: 'Against Graffiti',
    description: 'One shoulder to wall, body angled toward camera.',
    image: require('@/assets/poses/street/against-graffiti.jpg'),
  },
  {
    id: 'street-003',
    category: 'street',
    title: 'Coffee Walk',
    description: 'Hold a cup at waist level while walking.',
    image: require('@/assets/poses/street/coffee-walk.jpg'),
  },
  {
    id: 'street-004',
    category: 'street',
    title: 'Night Neon',
    description: 'Stand in colored light; keep face toward brightest sign.',
    image: require('@/assets/poses/street/night-neon.jpg'),
  },
  {
    id: 'street-005',
    category: 'street',
    title: 'Crosswalk',
    description: 'Pause on stripes, one foot ahead, looking left or right.',
    image: require('@/assets/poses/street/crosswalk.jpg'),
  },
  {
    id: 'street-006',
    category: 'street',
    title: 'Alley Frame',
    description: 'Center yourself in a narrow alley for depth.',
    image: require('@/assets/poses/street/alley-frame.jpg'),
  },
  {
    id: 'mirror-001',
    category: 'mirror',
    title: 'Phone Cover',
    description: 'Hold phone at chest height, covering part of your face.',
    image: require('@/assets/poses/mirror/phone-cover.jpg'),
  },
  {
    id: 'mirror-002',
    category: 'mirror',
    title: 'Full Body',
    description: 'Step back until head-to-toe fits with a little headroom.',
    image: require('@/assets/poses/mirror/full-body.jpg'),
  },
  {
    id: 'mirror-003',
    category: 'mirror',
    title: 'Over Shoulder',
    description: 'Look over your shoulder into the mirror.',
    image: require('@/assets/poses/mirror/over-shoulder.jpg'),
  },
  {
    id: 'mirror-004',
    category: 'mirror',
    title: 'Peace Sign',
    description: 'Soft peace sign near your face — keep it playful, not stiff.',
    image: require('@/assets/poses/mirror/peace-sign.jpg'),
  },
  {
    id: 'mirror-005',
    category: 'mirror',
    title: 'Outfit Check',
    description: 'One hand on hip, phone in the other, checking the fit.',
    image: require('@/assets/poses/mirror/outfit-check.jpg'),
  },
  {
    id: 'mirror-006',
    category: 'mirror',
    title: 'Squat Mirror',
    description: 'Low squat with heels lifted or flat — pick what feels stable.',
    image: require('@/assets/poses/mirror/squat-mirror.jpg'),
  },
];

export function getPoseById(id: string): Pose | undefined {
  return poses.find((p) => p.id === id);
}

const posesByCategory = new Map<PoseCategoryId, Pose[]>();

export function getPosesByCategory(category: PoseCategoryId): Pose[] {
  let list = posesByCategory.get(category);
  if (!list) {
    list = poses.filter((p) => p.category === category);
    posesByCategory.set(category, list);
  }
  return list;
}

export function searchPoses(query: string): Pose[] {
  const q = query.trim().toLowerCase();
  if (!q) {
    return poses;
  }
  return poses.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q),
  );
}
