# POSER cartoon mascot (“Po”)

Friendly **chibi** character: big head, expressive eyes, hand-on-hip + model pose. Use the same art on the app icon, in UI, stickers, and future motion.

## Layer IDs (animate separately)

| Layer ID | Role |
|----------|------|
| `poser-mascot-bg` | App icon background (`#050506`) |
| `poser-mascot-viewfinder` | Camera frame corners (icon layout only) |
| `poser-mascot-ghost` | Warm offset duplicate — reference overlay |
| `poser-mascot-body` | Limbs, torso, head (outlined cartoon) |
| `poser-mascot-face` | Eyes, blush, smile |

## Layouts (`<PoserMascot layout="…" />`)

| Layout | Use |
|--------|-----|
| `icon` | Home tile, store icon, splash — viewfinder + ghost |
| `character` | Headers, loading, camera chrome — no viewfinder |
| `avatar` | Chat, profile, tiny badges — zoomed face + shoulders |

## Source files

- `poser-mascot.svg` — full 1024 app icon
- `poser-mascot-foreground.svg` — Android adaptive / monochrome
- `master-1024.png` — raster master (regenerated from SVG via `npm run export:icons`)
- `assets/images/icon.png` — used for iOS/Android icon **and** native splash (`app.json`, 92pt)
- `src/constants/po-mascot-art.ts` — paths/colors for in-app vector (keep in sync with SVG)

## Export

```bash
npm run export:icons
npm run verify:icons
```

## Motion (later)

Drive ghost `translateX/Y` + opacity; face blink on `poser-mascot-face`; body sway on `poser-mascot-body`. Same groups map to Rive/Lottie exports from `poser-mascot.svg`.
