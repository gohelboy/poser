/**
 * Export POSER app icons into assets/images/ (store-safe squares).
 * Run: node scripts/export-app-icons.mjs
 *
 * App Store: 1024×1024 PNG/JPEG, square, no transparency on marketing icon.
 * Play Store listing: 512×512 PNG (32-bit); adaptive layers 1024×1024.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

let sharp;
try {
  sharp = (await import('sharp')).default;
} catch {
  console.error('Icon export needs sharp locally: npm install --save-dev sharp');
  process.exit(1);
}

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const outDir = path.join(root, 'assets', 'images');
const iconDir = path.join(root, 'assets', 'icon');

const masterSvg = path.join(iconDir, 'poser-mascot.svg');
const masterPng = path.join(iconDir, 'master-1024.png');
const foregroundSvg = path.join(iconDir, 'poser-mascot-foreground.svg');

const BG = { r: 5, g: 5, b: 6 };

/** Centre-crop to exact square, flatten alpha for store submission. */
async function squareStorePng(input, output, size) {
  await sharp(input)
    .resize(size, size, { fit: 'cover', position: 'centre' })
    .flatten({ background: BG })
    .png({ compressionLevel: 9 })
    .toFile(output);
}

async function squareForegroundPng(input, output, size) {
  await sharp(input)
    .resize(size, size, { fit: 'cover', position: 'centre' })
    .flatten({ background: BG })
    .png({ compressionLevel: 9 })
    .toFile(output);
}

async function solidBackgroundSquare(output, size) {
  await sharp({
    create: { width: size, height: size, channels: 3, background: BG },
  })
    .png({ compressionLevel: 9 })
    .toFile(output);
}

/** Monochrome themed icon — white glyph on transparent (Android 13+). */
async function monochromePng(input, output, size) {
  await sharp(input)
    .resize(size, size, { fit: 'cover', position: 'centre' })
    .png({ compressionLevel: 9 })
    .toFile(output);
}

async function main() {
  fs.mkdirSync(outDir, { recursive: true });

  if (!fs.existsSync(masterSvg)) {
    throw new Error(`Missing ${masterSvg}`);
  }

  await sharp(masterSvg)
    .resize(1024, 1024, { fit: 'cover', position: 'centre' })
    .flatten({ background: BG })
    .png({ compressionLevel: 9 })
    .toFile(masterPng);

  const masterMeta = await sharp(masterPng).metadata();
  if (masterMeta.width !== masterMeta.height) {
    console.warn(
      `Warning: master is ${masterMeta.width}×${masterMeta.height}; exporting as centre-cropped square.`,
    );
  }

  // iOS / Expo primary + App Store Connect (1024×1024, opaque square)
  await squareStorePng(masterPng, path.join(outDir, 'icon.png'), 1024);

  // Google Play high-res listing icon (512×512 square)
  await squareStorePng(masterPng, path.join(outDir, 'play-store-icon.png'), 512);

  // Android adaptive icon layers (1024×1024 each)
  await squareForegroundPng(masterPng, path.join(outDir, 'android-icon-foreground.png'), 1024);
  await solidBackgroundSquare(path.join(outDir, 'android-icon-background.png'), 1024);
  await monochromePng(foregroundSvg, path.join(outDir, 'android-icon-monochrome.png'), 1024);

  await squareStorePng(masterPng, path.join(outDir, 'splash-icon.png'), 512);
  await squareStorePng(masterPng, path.join(outDir, 'favicon.png'), 48);

  console.log('Exported square store icons to assets/images/');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
