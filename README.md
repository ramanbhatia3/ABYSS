# ABYSS

ABYSS is a one-page ocean-depth portfolio for Ramandeep Bhatia, built with React, Vite, Tailwind CSS v4 and Motion.

## Run

```powershell
npm.cmd install
npm.cmd run dev -- --host 127.0.0.1 --port 5173 --strictPort
```

## Build

```powershell
npm.cmd run build
npm.cmd run preview
```

## Folder structure

- `src/components` — zones, HUD, navigation, report, effects, `/projects`, and `/blogs`
- `src/data` — resume (`portfolio.js`) and project (`projects.js`) data
- `src/easter-eggs` — 8 individual easter eggs plus `config.js` and `registry.jsx`
- `src/hooks` — depth, telemetry, and focus-trap hooks
- `public` — portfolio images and project previews

## Easter eggs

- **Anglerfish eyes** — Find five glowing eye sets in Midnight with the flashlight; touch users can tap the eyes. Five finds unlock the badge.
- **Treasure chest** — Click the hidden chest on the Hadal floor.
- **Kraken mode** — Type `kraken`; touch users can use the hidden tap pattern on the Hadal floor.
- **Bioluminescence burst** — Click the background 10 times within 2.4 seconds.
- **Message in a bottle** — Click the bottle in Sunlight.
- **Konami code** — Use Up Up Down Down Left Right Left Right B A.
- **Konami touch alternative** — Long press the hidden lower-right touch target.
- **Idle jellyfish** — Wait 30 seconds without input.
- **Console message** — Open browser developer tools.

## Keyboard shortcuts

- `Ctrl+K` / `Cmd+K` — open command palette
- `Escape` — close overlays and reports
- Arrow keys — move through sonar blips and command choices
- `Tab` — reach every skill and control

## Accessibility

- Semantic sections, focus states and live clipboard status
- “Lights on” toggle with fully readable content
- Reduced-motion fallback
- Plain screen-reader skill list
- Touch alternatives for keyboard-only interactions
- Focus trapping and focus restoration in the command palette

## Placeholders

- `/og-abyss-placeholder.png` — add the final Open Graph image at this path (`index.html`)

## Vercel deploy

1. Push the project to GitHub.
2. Import the repository in Vercel.
3. Use the Vite preset and `npm run build`.
4. Set output directory to `dist`.
5. Keep `vercel.json` so `/projects/:id` refreshes correctly.
