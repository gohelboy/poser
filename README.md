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

Scan the QR code with **Expo Go** on a physical phone for quick JS testing. **Tap-to-focus / exposure** and full camera features require a **native APK** (see below), not Expo Go.

## Shareable Android APK (no Android Studio)

Build a **standalone `.apk`** in the cloud ([EAS Build](https://docs.expo.dev/build/introduction/)). You can copy it to your phone, or send the file (Drive, WhatsApp, etc.) to friends.

```bash
cd poseguide-app
npm install
npx eas-cli login                    # once — browser sign-in (free Expo account)
npx eas-cli build -p android --profile apk
```

When the build finishes (~10–20 min):

1. Open the **build URL** from the terminal (or [expo.dev](https://expo.dev) → your project → Builds).
2. **Download** the `.apk` file to your PC or phone.
3. **Install** on Android: open the file → allow “Install unknown apps” for Files/Chrome if prompted.

**Share with friends:** send them the same `.apk` file. They install it like any sideloaded app (not via Play Store). Each person may need to allow installs from that source once.

This is a **release-style** build (not Expo Go). Camera focus/exposure works in this APK.

Do **not** use the `development` profile for sharing — that build expects a dev client.

### Codemagic (alternative CI)

Push triggers `codemagic.yaml` → **POSER Android APK (test)** on [Codemagic](https://codemagic.io). Download the `.apk` from build **Artifacts** (debug APK, fine for sideload testing). For signed release APK, add an Android keystore in Codemagic team settings and switch Gradle to `assembleRelease`.

## Project layout

- `src/app/` — screens (home, category library, camera, preview)
- `src/data/poses.ts` — local pose catalog (add entries + images without code changes elsewhere)
- `assets/poses/` — pose reference images by category
- `scripts/seed-pose-assets.mjs` — copies a placeholder into each pose file for development

## Replacing placeholders

1. Drop licensed photos into `assets/poses/<category>/` using the same filenames as in `poses.ts`, or add new files and new objects in `poses.ts`.
2. No backend or network required at runtime.
