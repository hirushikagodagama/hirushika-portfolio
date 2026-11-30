// Cloudflare deploy settings. Run `npm run deploy` to publish.
// Plain object export (same shape as defineConfig from "cf/config") so no install is needed.
export default {
  worker: {
    name: "hirushika-portfolio",
    compatibilityDate: "2026-11-01",
    domains: ["hirushika.dev", "www.hirushika.dev"],
  },
};
