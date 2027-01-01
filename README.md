# Slabvolt™

Public landing site for [slabvolt.com](https://slabvolt.com).

Slabvolt is an open-source ESP32 circuit simulator written in Rust. It runs real, unmodified ESP32 firmware against an analog circuit solved the way SPICE solves it, checked against ngspice to within 1%. The clock is a deterministic 1 picosecond. A bill of materials (part numbers, supplier links, ZAR prices) stays with the circuit as you build.

Status: pre-alpha 0.0.1. ESP32-C3 works end to end with unmodified esp-hal, Arduino-ESP32 3.3.12, and ESP-IDF v5.3.2 MVP demos. The desktop app includes schematic and breadboard editors; classic ESP32 DevKit boards run through a QEMU sidecar. Licence: [AGPL-3.0-or-later](https://www.gnu.org/licenses/agpl-3.0.html). Interop crates: MIT OR Apache-2.0. A commercial licence is available separately.

The simulator was formerly named Ohmforge. The source lives at [github.com/slabvolt/slabvolt](https://github.com/slabvolt/slabvolt).

## Run locally

Requires Node.js 20 or newer.

```sh
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```sh
npm run build
```

`npm run build` produces a Next.js production build. Pages are statically generated. `proxy.ts` serves Markdown when a client sends `Accept: text/markdown`. `npm run lint` and `npm run typecheck` check the project.

To preview the production build:

```sh
npm start
```

## Deploy

The site deploys on Vercel, including the free Hobby plan, with the default Next.js settings. Connect the repository and leave the framework preset on Next.js. No `vercel.json` is required. Content negotiation needs the Next.js server runtime, so the site is not a static `output: 'export'` build.

## Brand and type

Logo files live in `public/brand/`. Use those files as they are. SLAB stays white and VOLT stays signal orange (`#ff5a14`). Do not recolour, retype, or redraw the wordmark.

Interface text is JetBrains Mono NL (no ligatures), self-hosted from `fonts/`. The font is under the SIL Open Font License; see `fonts/OFL.txt`.
