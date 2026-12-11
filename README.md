# Virgo Case Study

A Next.js implementation of the supplied Virgo Figma case-study export.

## Requirements

- Node.js 20.9+
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Responsive behaviour

This project intentionally does **not** use a conventional responsive layout. The Figma composition is preserved on a fixed 1500px-wide artboard and uniformly scaled to fit the available viewport width (up to its original 1500px width). All elements keep their original relative positions and sizes; mobile does not rearrange, stack, or hide content.

The long page remains vertically scrollable. If you update the Figma canvas dimensions, update `ARTBOARD_WIDTH` / `ARTBOARD_HEIGHT` in `VirgoCaseStudy.tsx` and the matching dimensions in `globals.css`.

## Replace image placeholders

Replace the transparent PNG files in `public/images/` with your exported Figma images. Keep the filenames unchanged, or update the corresponding `src` paths in `src/components/case-study/VirgoCaseStudy.tsx`.

| Placeholder | Suggested content based on Figma export |
|---|---|
| `Image12.png` | Virgo hero artwork |
| `Image13.png` | Workspace / product visual |
| `1c94b10e8bb342d58a99d134596fbcd3photoroom2.png` | Virgo brand mark / logo artwork |
| `1OverviewDashboard1.png` | Overview dashboard screen |
| `Group201.png` | Customer experience screen group |
| `Group202.png` | Operational intelligence screen group |
| `Group2111.png` | Interface / interaction scope screen group |
| `Image14.png` | Closing product visual |

All image placeholders are transparent 1×1 PNGs so the page can run immediately without broken-image icons. Replace them with the real exports before publishing.

## Project structure

```text
virgo-case-study/
├── public/
│   ├── fonts/
│   └── images/
│       ├── brand/
│       └── sections/
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   └── case-study/
│   │       └── VirgoCaseStudy.tsx
│   └── lib/
├── docs/
├── package.json
├── postcss.config.mjs
├── tsconfig.json
└── next.config.ts
```

The Figma-exported page component is kept together initially to preserve the supplied coordinates and visual hierarchy. It can be split into section components later without changing the artboard strategy.
