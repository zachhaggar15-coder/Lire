export const RSS_LISTING_CDN_CACHE_CONTROL = "public, s-maxage=21600, stale-while-revalidate=86400";

/**
 * Keep browsers revalidating while Vercel serves the shared, non-personalised
 * listing from its CDN. Diagnostic, refresh and individual-item responses do
 * not use these headers.
 */
export function getRssListingCacheHeaders(): Record<string, string> {
  return {
    "Cache-Control": "public, max-age=0, must-revalidate",
    "Vercel-CDN-Cache-Control": RSS_LISTING_CDN_CACHE_CONTROL,
  };
}

/** How many texts a plain (unfiltered) request gets by default. */
export const DEFAULT_LIMIT = 5;
const MAX_LIMIT = 50;

export function parseLimit(raw: string | null): number {
  const n = Number(raw);
  if (!Number.isFinite(n) || n <= 0) return DEFAULT_LIMIT;
  return Math.min(MAX_LIMIT, Math.floor(n));
}

export function clampRssSelectionToLimit<T>(items: T[], limit: number): T[] {
  return items.slice(0, Math.max(0, limit));
}
