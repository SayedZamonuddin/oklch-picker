# OKLCH Color Picker

Interactive color picker for the [OKLCH](https://oklch.com) perceptually uniform color space. Built with React + Vite.

## Features

- **Four sliders** — Lightness, Chroma, Hue, Alpha with live gradient tracks
- **Multi-format I/O** — displays OKLCH, RGB, and HEX; accepts any CSS color as input
- **Out-of-gamut detection** — warns when colors fall outside sRGB, shows nearest displayable color
- **Shareable URLs** — color state encoded in the URL hash

## Quick Start

```bash
npm install
npm run dev
```

## Tech Stack

- **React 18** via Vite
- **[culori](https://culorijs.org/)** for color space math and gamut mapping
