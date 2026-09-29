/**
 * Downloads pose reference photos from Unsplash CDN (free to use under Unsplash License).
 * Run: node scripts/fetch-pose-images.mjs
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const manifestPath = path.join(__dirname, 'pose-image-manifest.json');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

async function download(url, dest) {
  const res = await fetch(url, {
    headers: { 'User-Agent': 'POSER-MVP/1.0 (dev asset fetch)' },
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} for ${url}`);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, buf);
}

let ok = 0;
let fail = 0;

for (const item of manifest) {
  const dest = path.join(root, 'assets', 'poses', item.path);
  try {
    process.stdout.write(`Fetching ${item.id}… `);
    await download(item.url, dest);
    console.log('ok');
    ok += 1;
  } catch (e) {
    console.log('failed', e.message);
    fail += 1;
  }
}

console.log(`Done. ${ok} saved, ${fail} failed.`);
