/**
 * Verify app icon assets meet square store requirements.
 * Run: node scripts/verify-app-icons.mjs
 */
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const imagesDir = path.join(__dirname, '..', 'assets', 'images');

const REQUIRED = [
  { file: 'icon.png', width: 1024, height: 1024, opaque: true },
  { file: 'play-store-icon.png', width: 512, height: 512, opaque: true },
  { file: 'android-icon-foreground.png', width: 1024, height: 1024, opaque: true },
  { file: 'android-icon-background.png', width: 1024, height: 1024, opaque: true },
  { file: 'android-icon-monochrome.png', width: 1024, height: 1024, opaque: false },
  { file: 'splash-icon.png', width: 512, height: 512, opaque: true },
];

async function verify() {
  let failed = false;

  for (const spec of REQUIRED) {
    const filePath = path.join(imagesDir, spec.file);
    const meta = await sharp(filePath).metadata();

    if (meta.width !== spec.width || meta.height !== spec.height) {
      console.error(
        `FAIL ${spec.file}: expected ${spec.width}×${spec.height}, got ${meta.width}×${meta.height}`,
      );
      failed = true;
      continue;
    }

    if (meta.width !== meta.height) {
      console.error(`FAIL ${spec.file}: not square`);
      failed = true;
      continue;
    }

    if (spec.opaque && meta.hasAlpha) {
      console.error(`FAIL ${spec.file}: expected opaque PNG (no alpha) for store icon`);
      failed = true;
      continue;
    }

    console.log(`OK   ${spec.file} ${meta.width}×${meta.height}${meta.hasAlpha ? ' +alpha' : ''}`);
  }

  if (failed) {
    process.exit(1);
  }

  console.log('All store icon checks passed.');
}

verify().catch((err) => {
  console.error(err);
  process.exit(1);
});
