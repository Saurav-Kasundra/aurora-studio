# Aurora Studio — UI in motion

An original single-page premium frontend experiment by Saurav Kasundra, built around the **official React Bits Aurora** component. Explore a responsive landing page and compare the identical layout with and without Aurora.

[**Try the live demo**](https://aurora-studio-eight-woad.vercel.app/) · [React Bits Aurora](https://reactbits.dev/backgrounds/aurora)

![Aurora Studio desktop preview](proof/desktop-after.webp)

## Run locally

Requires a Node version supported by the installed Vite release (see Vite requirements). 

```bash
npm ci
npm run dev
npm run build
npm run preview
```

## What the demo proves

- Before/After toggle unmounts or mounts the actual WebGL Aurora component.
- Three palettes, speed and amplitude sliders, cursor interaction, pause, reset, and copied live configuration.
- Keyboard-operable controls, user reduced-motion preference, and static gradient fallback when WebGL 2 is unavailable.
- Responsive layout, no API keys, no backend, no paid dependencies.

## Source attribution

Official Aurora JS/CSS component obtained from:
- https://reactbits.dev/r/Aurora-JS-CSS.json
- https://www.reactbits.dev/backgrounds/aurora
- https://github.com/DavidHDev/react-bits

The original upstream files and license notice are retained under `src/components/aurora/`. React Bits is © David Haz and is licensed under MIT + Commons Clause. This repository is intended as a complete original demonstration application, not a component redistribution package. Refer to the included upstream license.

## Deploy to Vercel

Import this repository as a Vite project. Use `npm ci` and `npm run build`; output directory `dist`. No secrets, environment variables or custom domains are required. Use Hobby for a personal/non-commercial project, within plan limits. Do not upgrade or enter billing information.

## Links

- [GitHub source](https://github.com/Saurav-Kasundra/aurora-studio)
- [Live Vercel production demo](https://aurora-studio-eight-woad.vercel.app/) — deployed and verified (Before/After, palette, pause, reset; no desktop overflow).

## UI smoke tests

With the dev server running on port 4174:

```bash
npx playwright install chromium
npm run dev -- --host 127.0.0.1 --port 4174
# In another terminal
npm run test:ui
```

A successful local Chromium smoke-test run checked WebGL2, Before/After, palettes, sliders, switches, copied configuration, reset, desktop/mobile overflow and reduced-motion support, with no uncaught page errors. Captured evidence is in `proof/` (compressed WebP copies of local screenshots). The local report is not a claim of cross-browser coverage.

| Before | After |
| --- | --- |
| ![Static layout](proof/desktop-before.webp) | ![Aurora layout](proof/desktop-after.webp) |

![Mobile preview](proof/mobile.webp)
