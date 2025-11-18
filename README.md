# Memory Crystals

A cinematic 3D webpage: a glowing underground cavern filled with floating, luminescent crystals. The environment feels futuristic, mysterious, and sacred — like a vault of memories.

Theme: Reflection • Memory • Inner Wisdom

## Tech Stack
- React 18 + TypeScript
- Vite
- three.js
- React Three Fiber + @react-three/drei
- @react-three/postprocessing (Bloom, GodRays, Vignette)

## Color Palette
- Amethyst Purple `#8B5CF6`
- Cyan Glow `#59E8FF`
- Deep Cavern Blue `#020E1F`
- Soft Silver `#CBD5E1`

## Features
- Floating crystals with soft pulsing light
- Light beams (shafts) through cavern ceiling
- Slow drifting particles (dust motes)
- Subtle fog for depth
- Reflective, water-like ground
- Hover interaction: crystals brighten and gently rotate/scale
- Click interaction: holographic info card opens near the crystal
- Cinematic camera: smooth descent from darkness, gentle dolly/pan

## Getting Started

1) Install dependencies (Node 18+)

```
npm install --legacy-peer-deps
```

2) Run the dev server

```
npm run dev
```

3) Open the app

Vite will print a local URL, e.g. http://localhost:5173

## Project Structure
```
memory-crystals/
├─ index.html
├─ package.json
├─ tsconfig.json
├─ vite.config.ts
├─ src/
│  ├─ main.tsx
│  ├─ App.tsx
│  ├─ styles.css
│  └─ components/
│     └─ MemoryCrystalsScene.tsx
└─ README.md
```

## Tuning & Notes
- Postprocessing intensity (Bloom/GodRays) can be tuned in `MemoryCrystalsScene.tsx`.
- Particle density, fog range, and reflective ground strength can be adjusted for performance.
- To add real content, populate the `title`/`subtitle` of generated crystals or source them from data.
