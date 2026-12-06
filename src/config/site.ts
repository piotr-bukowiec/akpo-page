/**
 * Public origin of the site, used for canonical URLs, hreflang links, Open Graph
 * and the sitemap. Set SITE_URL (see .env.example). Pages are prerendered, so
 * the value is read at build time.
 */
function readSiteUrl(): string {
  const raw = process.env.SITE_URL?.trim() || "http://localhost:3000";
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    throw new Error(`SITE_URL must be an absolute URL (e.g. https://example.com), got "${raw}"`);
  }
  return url.origin;
}

export const siteUrl = readSiteUrl();

/** Section anchors, in page order. Labels live in messages under nav.*. */
export const sections = ["about", "offer", "cnc", "projects", "catalogs", "contact"] as const;
export type SectionId = (typeof sections)[number];
