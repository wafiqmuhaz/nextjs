# AfiaCloud — Next.js Template

Static-exported Next.js 14 (App Router) project for AfiaCloud Hosting.

## Quick Start
```bash
npm install
npm run build   # outputs to /out
```

## Deploy to AfiaCloud
1. Go to **Dashboard → Hosting → Create**
2. Select **Next.js** framework
3. Upload this folder (drag & drop) or paste your GitHub repo URL
4. AfiaCloud auto-detects: `npm run build` → `/out`

## Key Config
- `next.config.mjs`: `output: 'export'` enables full static generation
- No server-side features (no API routes, no SSR)
- Images use `unoptimized: true` for static compatibility

## Output
After build, the `/out` directory contains the complete static site.
