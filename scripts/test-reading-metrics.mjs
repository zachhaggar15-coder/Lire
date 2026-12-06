import assert from "node:assert/strict";
import { registerHooks } from "node:module";

const results = { app: true, allowed: true, db: true, error: false, writes: [] };
globalThis.sorlioTestMetrics = results;
const stubs = new Map([
  ["@/lib/androidApp", "export const isAndroidApp = () => globalThis.sorlioTestMetrics.app"],
  ["@/lib/server/rateLimit", "export const clientIp=()=> 'test'; export const rateLimit=async()=>globalThis.sorlioTestMetrics.allowed"],
  ["@/lib/supabase/server", `export function getSupabaseServiceClient() {
    const s = globalThis.sorlioTestMetrics;
    return s.db ? { rpc: async (name, params) => { s.writes.push([name, params]); return {error: s.error}; } } : null;
  }`],
]);
const hooks = registerHooks({
  resolve(specifier, context, nextResolve) {
    return stubs.has(specifier)
      ? { shortCircuit: true, url: "data:text/javascript," + encodeURIComponent(stubs.get(specifier)) }
      : nextResolve(specifier, context);
  },
});

process.env.NEXT_PUBLIC_READING_METRICS = "1";
const m = await import("../src/lib/readingMetrics.ts");
const { POST } = await import("../src/app/api/reading-metrics/route.ts");
const saved = new Map();
Object.defineProperty(globalThis, "localStorage", { configurable: true, value: {
  getItem: (k) => saved.get(k) ?? null,
  setItem: (k, v) => saved.set(k, v),
  removeItem: (k) => saved.delete(k),
} });
globalThis.document = { visibilityState: "visible" };
const sends = [];
globalThis.fetch = async (url, init) => sends.push([url, init]);
let day = 402;
Date.now = () => day * 86400000;

m.recordFirstReadingCompletion();
assert.equal(sends.length, 0, "no event before consent");
assert.equal(saved.size, 0, "no measurement storage before consent");
results.app = false;
assert.equal(m.setReadingMetricsConsent(true), false, "ordinary browsers are excluded");
results.app = true;
assert.equal(m.setReadingMetricsConsent(true), true);
m.recordReadingReturn();
assert.equal(sends.length, 0, "opening without reading does not count");
m.recordFirstReadingCompletion();
m.recordFirstReadingCompletion();
m.recordReadingReturn();
assert.deepEqual(sends.map(([url, options]) => [url, options.body, options.credentials, options.referrerPolicy]),
  [["/api/reading-metrics", "first_completion", "omit", "no-referrer"]]);
day += 1;
document.visibilityState = "hidden";
m.recordReadingReturn();
assert.equal(sends.length, 1, "hidden app does not count");
document.visibilityState = "visible";
m.recordReadingReturn();
m.recordReadingReturn();
assert.equal(sends.length, 2);
assert.equal(sends[1][1].body, "return_within_week");

saved.clear();
m.setReadingMetricsConsent(true);
m.recordFirstReadingCompletion();
m.setReadingMetricsConsent(false);
day += 1;
m.recordReadingReturn();
assert.equal(sends.length, 3, "turning consent off stops reports");
assert.equal(m.isReturnWithinWeek("100", 107), true);
assert.equal(m.isReturnWithinWeek("100", 108), false);
assert.equal(m.isReturnWithinWeek("100", 100), false);
assert.equal(m.isReturnWithinWeek(null, 101), false);

const host = "https://sorlio.example";
const submit = async (body = "first_completion", origin = host, contentType = "text/plain") =>
  (await POST(new Request(host + "/api/reading-metrics", {
    method: "POST", body, headers: { origin, "content-type": contentType },
  }))).status;
delete process.env.NEXT_PUBLIC_READING_METRICS;
assert.equal(await submit(), 404);
process.env.NEXT_PUBLIC_READING_METRICS = "1";
assert.equal(await submit("first_completion", "https://other.example"), 403);
assert.equal(await submit("first_completion", host, "application/json"), 415);
assert.equal(await submit("word_lookup"), 400);
assert.equal(await submit("first_completion " + "x".repeat(50)), 400);
results.allowed = false;
assert.equal(await submit(), 429);
results.allowed = true;
results.db = false;
assert.equal(await submit(), 503);
results.db = true;
assert.equal(results.writes.length, 0);
assert.equal(await submit(), 204);
assert.equal(await submit("return_within_week"), 204);
assert.deepEqual(results.writes, [
  ["sorlio_ops_increment", { p_metric: "reading.first_completion" }],
  ["sorlio_ops_increment", { p_metric: "reading.return_within_week" }],
]);
results.error = true;
assert.equal(await submit(), 503);
hooks.deregister();
console.log("26 checks passed");
