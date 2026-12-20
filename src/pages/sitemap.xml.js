// sitemap.xml built at compile time: every public page plus one URL per thread.
// 404 is left out.
import { threads } from "../lib/threads.js";
import { versusPages } from "../lib/versus.js";

const STATIC = ["/", "/threads/", "/identify/", "/gauge/", "/compare/", "/industries/", "/sources/", "/contribute/", "/showcase/", "/privacy/", "/terms/", "/cookies/", "/copyright/"];

export function GET({ site }) {
  const base = String(site).replace(/\/$/, "");
  // Thread pages carry lastmod from their last review date.
  const urls = [...STATIC.map((u) => ({ u })), ...threads.map((t) => ({ u: `/threads/${t.core.slug}/`, d: t.meta?.last_verified })), ...versusPages.map((v) => ({ u: `/compare/${v.slug}/` }))];
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map(({ u, d }) => `  <url><loc>${base}${u}</loc>${d ? `<lastmod>${d}</lastmod>` : ""}</url>`)
    .join("\n")}\n</urlset>\n`;
  return new Response(body, { headers: { "Content-Type": "application/xml" } });
}
