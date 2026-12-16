# Hirushika Godagama — Portfolio

One-page portfolio site: production work (jncocreation.com), vibe-code rescue service, projects and contact.

Static HTML/CSS/JS, no build step. Open `index.html` or deploy the folder to Vercel / GitHub Pages / Netlify.

## Deploy

Live at **https://hirushika.dev** (Cloudflare Workers static assets).

**Every update goes through GitHub Actions** (`.github/workflows/deploy.yml`):

- Push to `main` → build, dry-run check, deploy to Cloudflare, then a live smoke test.
- Pull request → build and dry-run check only; nothing is published.
- Manual re-run: Actions tab → *Deploy to Cloudflare* → *Run workflow*.

There is no local deploy script on purpose. To check a change before pushing: `npm ci && npm run check`.

Repo secrets needed: `CLOUDFLARE_API_TOKEN` (Workers Scripts: Edit, Workers Routes: Edit on hirushika.dev) and `CLOUDFLARE_ACCOUNT_ID`. Worker name and domains live in `cloudflare.config.ts`.

**Keep GitHub Pages enabled.** The case-study video (`assets/jnco-demo.mp4`) is served from the GitHub Pages copy first, because Cloudflare static assets don't answer byte-range requests and iOS Safari won't play video without them. The Cloudflare copy is only a fallback.
