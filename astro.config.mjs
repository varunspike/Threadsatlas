import { defineConfig } from "astro/config";

// Static output: deployable to Cloudflare Pages or GitHub Pages as-is.
export default defineConfig({
  output: "static",
  trailingSlash: "always",
  // The planned domain (not bought yet). Used for og:url, og:image and canonical links.
  site: "https://threadsatlas.com",
});
