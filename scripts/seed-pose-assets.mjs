/**
 * Copies a placeholder image into assets/poses/<category>/ for each pose id.
 * Run: node scripts/seed-pose-assets.mjs
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const source = path.join(root, 'assets', 'images', 'expo-logo.png');

const categories = [
  'solo',
  'couple',
  'friends',
  'travel',
  'sitting',
  'street',
  'mirror',
];

const filesByCategory = {
  solo: [
    'casual-wall-lean',
    'hands-in-pockets',
    'looking-away',
    'walking-toward',
    'chin-touch',
    'crossed-arms',
  ],
  couple: [
    'forehead-touch',
    'hand-hold-walk',
    'back-hug',
    'laugh-together',
    'side-by-side',
    'dip-pose',
  ],
  friends: [
    'group-lean',
    'jump-shot',
    'arms-around',
    'candid-laugh',
    'walking-away',
    'huddle',
  ],
  travel: [
    'scenic-point',
    'backpack-look',
    'stair-sit',
    'bridge-walk',
    'sunset-silhouette',
    'map-pose',
  ],
  sitting: [
    'bench-chill',
    'floor-sit',
    'steps-perch',
    'chair-lean',
    'cross-legged',
    'cafe-table',
  ],
  street: [
    'mid-stride',
    'against-graffiti',
    'coffee-walk',
    'night-neon',
    'crosswalk',
    'alley-frame',
  ],
  mirror: [
    'phone-cover',
    'full-body',
    'over-shoulder',
    'peace-sign',
    'outfit-check',
    'squat-mirror',
  ],
};

if (!fs.existsSync(source)) {
  console.error('Missing placeholder source:', source);
  process.exit(1);
}

for (const category of categories) {
  const dir = path.join(root, 'assets', 'poses', category);
  fs.mkdirSync(dir, { recursive: true });
  for (const slug of filesByCategory[category]) {
    const dest = path.join(dir, `${slug}.jpg`);
    fs.copyFileSync(source, dest);
  }
}

console.log('Pose placeholder assets created.');
