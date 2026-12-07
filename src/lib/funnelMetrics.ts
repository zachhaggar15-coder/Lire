import { isAndroidApp } from "@/lib/androidApp";

const PREFIX = "sorlio.funnelMetrics.v1";
const DAY_MS = 86_400_000;

type Surface = "android" | "web";
const webEnabled = process.env.NEXT_PUBLIC_SORLIO_FUNNEL_WEB === "1";
const androidEnabled = process.env.NEXT_PUBLIC_SORLIO_FUNNEL_ANDROID === "1";

function surface(): Surface | null {
  if (typeof window === "undefined") return null;
  const hasPlayBridge = typeof window.getDigitalGoodsService === "function";
  if (isAndroidApp() || hasPlayBridge) {
    return androidEnabled && isAndroidApp() && hasPlayBridge ? "android" : null;
  }
  const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
  const ua = nav.userAgent;
  const platform = nav.userAgentData?.platform;
  // An unidentified Android context may be a TWA without the referrer yet.
  // Do not misclassify it as web to get around the Android release gate.
  if (!ua || /android/i.test(ua) || (platform && /android/i.test(platform))) return null;
  return webEnabled ? "web" : null;
}

export function funnelMetricsAvailable(): boolean {
  return surface() !== null;
}

function key(scope: Surface, item: string): string {
  return `${PREFIX}.${scope}.${item}`;
}

const markers = ["first", "upgrade_viewed", "play_store_clicked", "checkout_started"] as const;
type Action = typeof markers[number];
type Event = "first_read" | "read_again_within_week" | Exclude<Action, "first">;

export function funnelMetricsOptedIn(): boolean {
  try {
    const scope = surface();
    return scope !== null && localStorage.getItem(key(scope, "consent")) === "yes";
  } catch {
    return false;
  }
}

export function setFunnelMetricsConsent(enabled: boolean): boolean {
  try {
    const scope = surface();
    if (!scope) return false;
    if (enabled) localStorage.setItem(key(scope, "consent"), "yes");
    else {
      localStorage.removeItem(key(scope, "consent"));
      for (const marker of markers) localStorage.removeItem(key(scope, marker));
    }
    return true;
  } catch {
    return false;
  }
}

function report(scope: Surface, event: Event): void {
  // The network receives a fixed event name and platform only. No auth cookies,
  // referrer or retry IDs; a lost response is not retried to avoid double counts.
  void fetch("/api/reading-metrics", {
    method: "POST",
    body: `${scope}:${event}`,
    credentials: "omit",
    referrerPolicy: "no-referrer",
    keepalive: true,
  }).catch(() => {});
}

function utcDay(): number {
  return Math.floor(Date.now() / DAY_MS);
}

export function recordReadingCompleted(): void {
  if (!funnelMetricsOptedIn()) return;
  try {
    const scope = surface();
    if (!scope) return;
    const marker = key(scope, "first");
    const first = localStorage.getItem(marker);
    const today = utcDay();
    if (first === null) {
      localStorage.setItem(marker, String(today));
      report(scope, "first_read");
      return;
    }
    if (!/^\d+$/.test(first)) return;
    const days = today - Number(first);
    if (days < 1) return;
    // Keep only a non-dated counted marker after the next day's reading
    // (or after the window passes). Do not send a raw date or identifier.
    localStorage.setItem(marker, "done");
    if (days <= 7) report(scope, "read_again_within_week");
  } catch {
    // Measurement must never interrupt reading.
  }
}

function recordDailyAction(event: Exclude<Action, "first">, onlyOn?: Surface): void {
  if (!funnelMetricsOptedIn()) return;
  try {
    const scope = surface();
    if (!scope || (onlyOn && scope !== onlyOn)) return;
    const marker = key(scope, event);
    const today = String(utcDay());
    if (localStorage.getItem(marker) === today) return;
    localStorage.setItem(marker, today);
    report(scope, event);
  } catch {
    // Measurement must never interrupt billing or navigation.
  }
}

export function recordUpgradeViewed(): void {
  recordDailyAction("upgrade_viewed");
}

export function recordPlayStoreClick(): void {
  recordDailyAction("play_store_clicked", "web");
}

export function recordCheckoutStarted(): void {
  recordDailyAction("checkout_started", "android");
}
