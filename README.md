# Aurora Studio — premium motion system

An original React + Vite UI experiment by Saurav Kasundra. V2 combines six official free React Bits components into a responsive motion studio: no paid API, backend, secrets, or custom domain.

**[Live production demo](https://aurora-studio-eight-woad.vercel.app/)** · **[GitHub source](https://github.com/Saurav-Kasundra/aurora-studio)**

![Aurora hero, V2](proof/v2/desktop-hero.webp)

## Six components, six practical uses

| Component | Actual use |
| --- | --- |
| [Aurora](https://reactbits.dev/backgrounds/aurora) | Live WebGL hero with palette, speed and amplitude controls |
| [Blur Text](https://reactbits.dev/text-animations/blur-text) | Soft-focus hero intro and replayable reveal |
| [Magnet](https://reactbits.dev/animations/magnet) | Pointer-responsive CTA with a working action |
| [Spotlight Card](https://reactbits.dev/components/spotlight-card) | Focus and hover-aware feature card with selectable highlight color |
| [Glare Hover](https://reactbits.dev/animations/glare-hover) | Glass surface with a replayable specular sweep |
| [Tilted Card](https://reactbits.dev/components/tilted-card) | Original studio identity card, pointer tilt and interactive flip |

![Interactive component studio](proof/v2/desktop-components.webp)

Use the Before/After control to compare the same interface with motion on or off. The Pause switch and system reduced-motion preference disable animated additions; essential content and actions stay available.

## Run locally

Use a Node version supported by the installed Vite release.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

Deploy as a Vite project on Vercel (personal Hobby within plan limits): install `npm ci`, build `npm run build`, output `dist`.

## Testing

V2 local Chromium smoke test passed 15 checks, including WebGL2, six modules, text replay, CTA, spotlight selection, glare mount, flip, before/after, pause/reset, desktop and 390px mobile overflow, reduced motion, and zero uncaught page errors. Screenshots and machine-readable report: [proof/v2](proof/v2/). V1 evidence is retained in [proof](proof/).

```sh
npx playwright install chromium
npm run dev -- --host 127.0.0.1 --port 4174
# In a second terminal:
npm run test:ui
node scripts/showcase-test.mjs
```

Set `CHROMIUM_PATH` to a locally installed Chromium executable if needed and `APP_URL` to test another origin.

| Static layout | Mobile |
| --- | --- |
| ![Before](proof/v2/desktop-before.webp) | ![Mobile](proof/v2/mobile.webp) |

## Upstream attribution

Official source: [DavidHDev/react-bits](https://github.com/DavidHDev/react-bits), [React Bits documentation](https://reactbits.dev/). Aurora was taken from the official JS/CSS registry and the five added components from the official JavaScript source. Upstream component files and MIT + Commons Clause license notices are retained in `src/components/aurora` and `src/components/reactbits`. This is an original complete web application demonstration, not a component redistribution package or a claim of authorship of React Bits.

This demo uses React, Vite and Motion. No paid subscription required to run it.
