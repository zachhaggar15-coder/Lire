import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { resolveTheme, THEME_INIT_SCRIPT, THEME_SURFACE } from "../src/lib/theme.ts";

let checks = 0;
function equal(left, right, message) {
  assert.equal(left, right, message);
  checks++;
}
function evaluateTheme({ preference, deviceDark, savedOnDevice = true }) {
  const doc = { documentElement: { dataset: {} } };
  const meta = { content: "" };
  doc.querySelector = () => ({ setAttribute: (_key, content) => { meta.content = content; } });
  runInNewContext(THEME_INIT_SCRIPT, {
    document: doc,
    localStorage: {
      getItem(key) {
        if (key === "sorlio.identity.active.v1") return "guest";
        if (!savedOnDevice || key !== "sorlio.v2:guest:lire.settings.v1") return null;
        return JSON.stringify({ theme: preference });
      },
    },
    window: { matchMedia: () => ({ matches: deviceDark }) },
  });
  return { dataset: doc.documentElement.dataset.theme, meta: meta.content };
}
for (const [preference, deviceDark, result] of [
  [undefined, false, "light"],
  [undefined, true, "light"],
  ["light", true, "light"],
  ["dark", false, "dark"],
  ["system", true, "dark"],
  ["system", false, "light"],
  ["unrecognized", true, "light"],
]) {
  const label = `preference ${String(preference)}, dark OS ${deviceDark}`;
  equal(resolveTheme(preference, deviceDark), result, label);
  const firstPaint = evaluateTheme({ preference, deviceDark });
  equal(firstPaint.dataset, result, `first paint: ${label}`);
  equal(firstPaint.meta, THEME_SURFACE[result], `browser chrome: ${label}`);
}
equal(evaluateTheme({ savedOnDevice: false, deviceDark: true }).dataset, "light", "fresh guest is light on a dark device");

function palette(block) {
  return Object.fromEntries([...block.matchAll(/--c-([\w-]+): (\d+) (\d+) (\d+);/g)].map(
    ([, name, r, g, b]) => [name, [Number(r), Number(g), Number(b)]],
  ));
}
function luminance(rgb) {
  return rgb.map((n) => n / 255).map((v) => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
    .reduce((sum, value, i) => sum + value * [0.2126, 0.7152, 0.0722][i], 0);
}
function contrast(colors, fore, back, scope) {
  const [brighter, darker] = [luminance(colors[fore]), luminance(colors[back])].sort((a, b) => b - a);
  const ratio = (brighter + 0.05) / (darker + 0.05);
  assert.ok(ratio >= 4.5, `${scope} ${fore} on ${back} had contrast ${ratio.toFixed(2)}; expected 4.5+`);
  checks++;
}
const css = readFileSync(new URL("../src/app/globals.css", import.meta.url), "utf8");
const manifest = JSON.parse(readFileSync(new URL("../public/manifest.json", import.meta.url), "utf8"));
equal(manifest.theme_color, THEME_SURFACE.light, "app manifest theme matches the light surface");
equal(manifest.background_color, THEME_SURFACE.light, "app manifest splash matches the light surface");
for (const [mode, block] of [
  ["light", css.match(/:root\s*\{([^}]+)\}/)[1]],
  ["dark", css.match(/html\[data-theme="dark"\]\s*\{([^}]+)\}/)[1]],
]) {
  const colors = palette(block);
  const background = `#${colors.cream.map((v) => v.toString(16).padStart(2, "0")).join("").toUpperCase()}`;
  equal(background, THEME_SURFACE[mode], `${mode} status bar matches the page`);
  for (const [fore, back] of [
    ["ink", "cream"], ["ink-muted", "cream"], ["ink-faint", "cream"],
    ["brand", "cream"], ["cream", "brand"], ["brand", "brand-light"],
    ["accent-pinktext", "cream"], ["accent-pinktext", "cream-card"],
    ["accent-pinktext", "accent-pink"], ["ink", "accent-pink"],
  ]) contrast(colors, fore, back, mode);
}
console.log(`${checks} checks passed`);
