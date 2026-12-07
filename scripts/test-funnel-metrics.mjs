import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import { readFile } from "node:fs/promises";

const state = { app: false, allows: true, writes: [] };
globalThis.sorlioFunnelTest = state;
const stubs = new Map([
  ["@/lib/androidApp", "export const isAndroidApp = () => globalThis.sorlioFunnelTest.app"],
  ["@/lib/server/rateLimit", "export const clientIp = () => 'test'; export const rateLimit = async () => globalThis.sorlioFunnelTest.allows"],
  ["@/lib/supabase/server", "export const getSupabaseServiceClient = () => ({rpc: async (name, body) => { globalThis.sorlioFunnelTest.writes.push([name,body]); return {error: null}; }});"],
]);
const hooks = registerHooks({
  resolve(specifier, context, nextResolve) {
    const src = stubs.get(specifier);
    return src ? { shortCircuit: true, url: "data:text/javascript," + encodeURIComponent(src) } : nextResolve(specifier, context);
  },
});

const local = new Map();
Object.defineProperty(globalThis, "localStorage", { configurable: true, value: {
  getItem: (k) => local.get(k) ?? null,
  setItem: (k, v) => local.set(k, v),
  removeItem: (k) => local.delete(k),
} });
const client = { userAgent: "Browser desktop" };
Object.defineProperty(globalThis, "navigator", { configurable: true, value: client });
globalThis.window = {};
const sends = [];
globalThis.fetch = async (url, init) => { sends.push([url, init]); };
let day = 402;
Date.now = () => day * 86400000;
delete process.env.NEXT_PUBLIC_READING_METRICS;
delete process.env.NEXT_PUBLIC_SORLIO_FUNNEL_WEB;
delete process.env.NEXT_PUBLIC_SORLIO_FUNNEL_ANDROID;

const { POST } = await import("../src/app/api/reading-metrics/route.ts");
const disabled = await import("../src/lib/funnelMetrics.ts?off");
const origin = "https://sorlio.example";
const post = async (body, site = origin) => (await POST(new Request(origin + "/api/reading-metrics", {
  method: "POST", body, headers: {origin: site},
}))).status;
assert.equal(disabled.funnelMetricsAvailable(), false);
assert.equal(disabled.setFunnelMetricsConsent(true), false);
assert.equal(await post("web:first_read"), 404);
process.env.NEXT_PUBLIC_SORLIO_FUNNEL_WEB = "1";
const web = await import("../src/lib/funnelMetrics.ts?web-only");
assert.equal(web.funnelMetricsAvailable(), true);
web.recordReadingCompleted();
web.recordUpgradeViewed();
web.recordPlayStoreClick();
assert.deepEqual(sends, []);
assert.equal(local.size, 0);
assert.equal(web.setFunnelMetricsConsent(true), true);
web.recordReadingCompleted();
web.recordReadingCompleted();
web.recordUpgradeViewed();
web.recordUpgradeViewed();
web.recordPlayStoreClick();
web.recordCheckoutStarted();
assert.deepEqual(sends.map(([, r]) => r.body), [
  "web:first_read", "web:upgrade_viewed", "web:play_store_clicked",
]);
day += 1;
web.recordReadingCompleted();
web.recordReadingCompleted();
assert.equal(sends.at(-1)[1].body, "web:read_again_within_week");
assert.equal(sends.length, 4);
assert.ok(sends.every(([url, r]) => url === "/api/reading-metrics" &&
  r.credentials === "omit" && r.referrerPolicy === "no-referrer"));
assert.equal(web.setFunnelMetricsConsent(false), true);
assert.equal(local.size, 0);
web.recordUpgradeViewed();
assert.equal(sends.length, 4);
web.setFunnelMetricsConsent(true);
web.recordReadingCompleted();
day += 8;
web.recordReadingCompleted();
assert.equal(sends.length, 5, "no late return");
client.userAgent = "Android Browser";
assert.equal(web.funnelMetricsAvailable(), false, "unknown Android is not web");
client.userAgent = "Reduced browser agent";
client.userAgentData = {platform: "Android"};
assert.equal(web.funnelMetricsAvailable(), false, "check low entropy platform as well");
state.app = true;
globalThis.window.getDigitalGoodsService = () => {};
assert.equal(web.funnelMetricsAvailable(), false, "Android flag is separately required");
assert.equal(await post("android:checkout_started"), 400);
assert.equal(await post("web:first_read", "https://elsewhere.example"), 403);
assert.equal(await post("web:checkout_started"), 400);
assert.equal(await post("web:upgrade_viewed:private-data"), 400);
assert.equal(await post("web:first_read" + "x".repeat(60)), 400);
state.allows = false;
assert.equal(await post("web:first_read"), 429);
state.allows = true;
assert.equal(await post("web:first_read"), 204);
assert.deepEqual(state.writes, [["sorlio_ops_increment", {p_metric: "funnel.web_first_read"}]]);
process.env.NEXT_PUBLIC_SORLIO_FUNNEL_ANDROID = "1";
delete process.env.NEXT_PUBLIC_SORLIO_FUNNEL_WEB;
const android = await import("../src/lib/funnelMetrics.ts?android-only");
assert.equal(android.funnelMetricsAvailable(), true);
assert.equal(android.funnelMetricsOptedIn(), false, "web choice is not reused on Android");
local.set("sorlio.readingMetrics.consent.v1", "yes");
assert.equal(android.funnelMetricsOptedIn(), false, "legacy reading choice is not reused");
android.setFunnelMetricsConsent(true);
android.recordCheckoutStarted();
android.recordCheckoutStarted();
android.recordPlayStoreClick();
assert.equal(sends.length, 6);
assert.equal(sends.at(-1)[1].body, "android:checkout_started");
assert.equal(await post("web:first_read"), 400);
assert.equal(await post("android:play_store_clicked"), 400);
assert.equal(await post("android:checkout_started"), 204);
assert.equal(state.writes.at(-1)[1].p_metric, "funnel.android_checkout_started");
state.app = false;
assert.equal(android.funnelMetricsAvailable(), false, "unverified Digital Goods bridge is ignored");
const bill = await readFile(new URL("../src/lib/premium/playBilling.ts", import.meta.url), "utf8");
assert.match(bill, /const payment = request\.show\(\);\s+recordCheckoutStarted\(\);\s+const response = await payment;/);
assert.equal(bill.split("recordCheckoutStarted();").length, 2, "only the payment-sheet path records checkout");

hooks.deregister();
console.log("38 checks passed");
