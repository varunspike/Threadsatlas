import { defineConfig } from "astro/config";

// Static output: deployable to Cloudflare Pages or GitHub Pages as-is.
export default defineConfig({
  output: "static",
  trailingSlash: "always",
});
