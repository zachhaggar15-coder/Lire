import { isAndroidApp } from "@/lib/androidApp";

const CONSENT = "sorlio.readingMetrics.consent.v1";
const FIRST_DAY = "sorlio.readingMetrics.firstDay.v1";
const RETURN_REPORTED = "sorlio.readingMetrics.return.v1";
const DAY_MS = 86400000;

export const readingMetricsEnabled = process.env.NEXT_PUBLIC_READING_METRICS === "1";
export type ReadingMetric = "first_completion" | "return_within_week";

export function readingMetricsOptedIn(): boolean {
  try {
    return readingMetricsEnabled && isAndroidApp() && localStorage.getItem(CONSENT) === "yes";
  } catch {
    return false;
  }
}

export function setReadingMetricsConsent(enabled: boolean): boolean {
  try {
    if (!readingMetricsEnabled || !isAndroidApp()) return false;
    if (enabled) localStorage.setItem(CONSENT, "yes");
    else localStorage.removeItem(CONSENT);
    return true;
  } catch {
    return false;
  }
}

/** Decide on-device; even the completion date stays on the device. */
export function isReturnWithinWeek(firstDay: string | null, today: number): boolean {
  if (firstDay === null || !/^\d+$/.test(firstDay)) return false;
  const days = today - Number(firstDay);
  return days >= 1 && days <= 7;
}

function utcDay(): number {
  return Math.floor(Date.now() / DAY_MS);
}

function report(metric: ReadingMetric): void {
  // Don't retry an ambiguous request: the server may already have counted it.
  // There are no per-reader or per-request IDs on the server.
  void fetch("/api/reading-metrics", {
    method: "POST",
    body: metric,
    credentials: "omit",
    referrerPolicy: "no-referrer",
    keepalive: true,
  }).catch(() => {});
}

export function recordFirstReadingCompletion(): void {
  if (!readingMetricsOptedIn()) return;
  try {
    if (localStorage.getItem(FIRST_DAY) !== null) return;
    localStorage.setItem(FIRST_DAY, String(utcDay()));
    report("first_completion");
  } catch {
    // Analytics must not affect reading, even when storage is disabled.
  }
}

export function recordReadingReturn(): void {
  if (!readingMetricsOptedIn() || document.visibilityState !== "visible") return;
  try {
    if (localStorage.getItem(RETURN_REPORTED) !== null) return;
    if (!isReturnWithinWeek(localStorage.getItem(FIRST_DAY), utcDay())) return;
    localStorage.setItem(RETURN_REPORTED, "yes");
    report("return_within_week");
  } catch {
    // Analytics must not affect reading.
  }
}
