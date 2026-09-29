# POSER (MVP)

Mobile app: pick a pose reference, open the camera with a transparent overlay, match your body, capture, save, and share — fully offline with bundled pose data.

## Stack

- Expo SDK 57, React Native, TypeScript, Expo Router
- `expo-camera`, `expo-media-library`, `expo-sharing`

## Run on device

```bash
cd poseguide-app
npm install
npm run fetch:poses  # download Unsplash/Pexels references into assets/poses/
npx expo start
```

Scan the QR code with **Expo Go** on a physical phone. Camera capture works best on a real device (not web).

## Project layout

- `src/app/` — screens (home, category library, camera, preview)
- `src/data/poses.ts` — local pose catalog (add entries + images without code changes elsewhere)
- `assets/poses/` — pose reference images by category
- `scripts/seed-pose-assets.mjs` — copies a placeholder into each pose file for development

## Replacing placeholders

1. Drop licensed photos into `assets/poses/<category>/` using the same filenames as in `poses.ts`, or add new files and new objects in `poses.ts`.
2. No backend or network required at runtime.
