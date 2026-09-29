import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const manifest = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'pose-image-manifest.json'), 'utf8'),
);

const lines = manifest.map(
  (m) => `  '${m.id}': '${m.url}',`,
);

const out = `/** Auto-generated — run: node scripts/generate-pose-remote-uris.mjs */\nexport const POSE_REMOTE_URIS: Record<string, string> = {\n${lines.join('\n')}\n};\n\nexport function getPoseRemoteUri(poseId: string): string | undefined {\n  return POSE_REMOTE_URIS[poseId];\n}\n`;

fs.writeFileSync(
  path.join(__dirname, '..', 'src', 'data', 'pose-remote-uris.ts'),
  out,
);

console.log('Wrote src/data/pose-remote-uris.ts');
