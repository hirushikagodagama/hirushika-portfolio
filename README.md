# Hirushika Godagama — Portfolio

One-page portfolio site: production work (jncocreation.com), vibe-code rescue service, projects and contact.

Static HTML/CSS/JS, no build step. Open `index.html` or deploy the folder to Vercel / GitHub Pages / Netlify.

## Deploy

Live at **https://hirushika.dev** (Cloudflare Workers static assets). Also mirrored on GitHub Pages.

```sh
npm run deploy   # copies index.html + assets into dist/, then `cf deploy dist`
```

Requires the Cloudflare `cf` CLI, signed in (`cf auth login`). Worker name and domains are set in `cloudflare.config.ts`.

**Keep GitHub Pages enabled.** The case-study video (`assets/jnco-demo.mp4`) is served from the GitHub Pages copy first, because Cloudflare static assets don't answer byte-range requests and iOS Safari won't play video without them. The Cloudflare copy is only a fallback.
