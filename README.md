# Road to 1000 Goals

A website tracking Cristiano Ronaldo's journey to 1000 career goals. Live at [roadto1000goals.com](https://roadto1000goals.com/).

## Tech Stack

- [Astro](https://astro.build/) - Static site generator
- [TailwindCSS](https://tailwindcss.com/) - Styling
- [Playwright](https://playwright.dev/) - Goal scraper

## Development

```bash
npm install
npm run dev
```

### Docker (no local Node needed)

```bash
docker compose up --build                 # dev server at http://localhost:4321
docker compose run --rm web npm run check # typecheck + lint
docker compose run --rm web npm run build # production build into dist/
```

## Ads (Google AdSense)

All ad settings live in `src/config/ads.ts`. While `client` is empty no ad code
is loaded (dev shows dashed placeholders). After AdSense approval, set your
`ca-pub-…` ID and the two ad unit slot IDs; `/ads.txt` is generated from it.
Only the bottom slot (below the goal list) is active; the top slot is commented
out in `src/layouts/Layout.astro` and only shows on screens 900px+ tall if re-enabled.

## Goal Scraper

Automated scraper fetches goals from Web Source and updates the site data.

```bash
npm run scrape           # Update goals
npm run scrape:dry-run   # Test without changes
```

### GitHub Actions

The scraper runs automatically every 10 minutes during match windows. Manual triggers always run via `workflow_dispatch`.

**Setup:**
1. Go to repo → Settings → Actions → General
2. Enable "Allow all actions"
3. Set "Workflow permissions" to **Read and write permissions**
4. Test via Actions tab → "Scrape Goals" → "Run workflow"

## Code Quality

```bash
npm run typecheck   # TypeScript type checking
npm run lint        # ESLint
npm run lint:fix    # ESLint with auto-fix
npm run check       # Run both typecheck and lint
```

## Build

```bash
npm run build
npm run preview
```

## Deployment (Cloudflare Workers)

The site is fully static and is deployed on Cloudflare Workers as static assets
(free plan: requests for static files are free and unlimited). Every push to `main`
builds and deploys, including the scraper's goal updates.

- Live: https://www.roadto1000goals.com (also https://roadto1000goals.fordragondev.workers.dev)
- Worker project settings:
  - Build command: `npm run build`
  - Output directory: `dist`
  - Node version: from `.node-version` (22)
- Domain (Cloudflare DNS): `roadto1000goals.com` and `www` are Worker custom domains.
  A Redirect Rule sends the root to `www`, and "Always Use HTTPS" is on.
- AI training crawlers are blocked in Security → Bot traffic (plus `public/robots.txt`).

Headers (security + caching) are in `public/_headers`. `src/pages/404.astro` must stay:
without a `404.html`, Cloudflare serves the homepage for every unknown URL.
`vercel.json` holds the same headers for the old Vercel deployment.

## Security

```bash
npm audit              # Check for vulnerabilities
npm outdated           # Check for outdated packages
npm update             # Update packages
```
