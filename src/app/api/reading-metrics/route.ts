import { clientIp, rateLimit } from "@/lib/server/rateLimit";
import { getSupabaseServiceClient } from "@/lib/supabase/server";

const counters = new Map([
  ["first_completion", "reading.first_completion"],
  ["return_within_week", "reading.return_within_week"],
]);
const funnelCounters = new Map([
  ["web:first_read", "funnel.web_first_read"],
  ["web:read_again_within_week", "funnel.web_read_again_within_week"],
  ["web:upgrade_viewed", "funnel.web_upgrade_viewed"],
  ["web:play_store_clicked", "funnel.web_play_store_clicked"],
  ["android:first_read", "funnel.android_first_read"],
  ["android:read_again_within_week", "funnel.android_read_again_within_week"],
  ["android:upgrade_viewed", "funnel.android_upgrade_viewed"],
  ["android:checkout_started", "funnel.android_checkout_started"],
]);
const maxBytes = 40;

async function readMetric(request: Request): Promise<string | null> {
  const reader = request.body?.getReader();
  if (!reader) return null;
  const buffer = new Uint8Array(maxBytes);
  let size = 0;
  try {
    for (;;) {
      const chunk = await reader.read();
      if (chunk.done) return new TextDecoder().decode(buffer.subarray(0, size));
      if (size + chunk.value.length > maxBytes) {
        void reader.cancel().catch(() => {});
        return null;
      }
      buffer.set(chunk.value, size);
      size += chunk.value.length;
    }
  } catch {
    return null;
  } finally {
    reader.releaseLock();
  }
}

export async function POST(request: Request) {
  const readingEnabled = process.env.NEXT_PUBLIC_READING_METRICS === "1";
  const webEnabled = process.env.NEXT_PUBLIC_SORLIO_FUNNEL_WEB === "1";
  const androidEnabled = process.env.NEXT_PUBLIC_SORLIO_FUNNEL_ANDROID === "1";
  if (!readingEnabled && !webEnabled && !androidEnabled) return new Response(null, { status: 404 });
  if (request.headers.get("origin") !== new URL(request.url).origin) {
    return new Response(null, { status: 403 });
  }
  if (!/^text\/plain(?:;|$)/i.test(request.headers.get("content-type") ?? "")) {
    return new Response(null, { status: 415 });
  }
  const name = (await readMetric(request)) ?? "";
  const funnelEnabled = name.startsWith("web:") ? webEnabled : androidEnabled;
  const counter = (readingEnabled ? counters.get(name) : undefined) ??
    (funnelEnabled ? funnelCounters.get(name) : undefined);
  if (!counter) return new Response(null, { status: 400 });
  if (!(await rateLimit(`reading-metrics:${clientIp(request)}`, 15, 60_000))) {
    return new Response(null, { status: 429 });
  }

  // Only daily event totals. Do not read auth, store payloads, or log events.
  const db = getSupabaseServiceClient();
  if (!db) return new Response(null, { status: 503 });
  const { error } = await db.rpc("sorlio_ops_increment", { p_metric: counter });
  return new Response(null, { status: error ? 503 : 204 });
}
