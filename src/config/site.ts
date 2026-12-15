import packageJson from "../../package.json";

const DEFAULT_SITE_URL = "https://jclopezespitia.sytes.net";

function parseSiteUrl(rawUrl: string | undefined): string {
  if (!rawUrl) return DEFAULT_SITE_URL;
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.origin;
    }
  } catch {
    // Invalid URL format falls back to canonical production domain
  }
  return DEFAULT_SITE_URL;
}

/**
 * Single source of truth for the portfolio site URL and global configuration.
 * Configured via NEXT_PUBLIC_SITE_URL environment variable with fallback to production domain.
 */
export const SITE_URL = parseSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);

export const SITE_LAST_UPDATED = "2026-12-06";
export const COPYRIGHT_YEAR = 2026;
export const APP_VERSION = packageJson.version;

/**
 * Helper to construct absolute canonical URLs for SEO, OpenGraph, sitemap, and assets.
 */
export function getAbsoluteUrl(path: string = ""): string {
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${cleanPath}`;
}
