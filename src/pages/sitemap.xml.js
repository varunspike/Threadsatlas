// sitemap.xml built at compile time: every public page plus one URL per thread.
// 404 is left out.
import { threads } from "../lib/threads.js";

const STATIC = ["/", "/threads/", "/identify/", "/gauge/", "/compare/", "/industries/", "/sources/", "/contribute/", "/showcase/", "/privacy/", "/terms/", "/cookies/", "/copyright/"];

export function GET({ site }) {
  const base = String(site).replace(/\/$/, "");
  const urls = [...STATIC, ...threads.map((t) => `/threads/${t.core.slug}/`)];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${base}${u}</loc></url>`)
    .join("\n")}\n</urlset>\n`;
  return new Response(body, { headers: { "Content-Type": "application/xml" } });
}
