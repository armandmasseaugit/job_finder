# CV Analyzer front end

Next.js (App Router, TypeScript) front end for the CV Analyzer API.

## Develop

```bash
cp .env.example .env.local   # points to the API, see below
npm install
npm run dev                  # http://localhost:3000
```

Run the API next to it (from the repository root):

```bash
ALLOWED_ORIGINS=http://localhost:3000 uv run uvicorn cv_analyzer.main:app
```

## Checks

```bash
npm run lint
npm run typecheck
npm run build
```

## Configuration

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_API_URL` | Base URL of the API, without a trailing slash. Read at build time. |
| `NEXT_PUBLIC_SITE_URL` | Public URL of the site (canonical links, sitemap, social cards), without a trailing slash. Optional, defaults to the Vercel URL. |
