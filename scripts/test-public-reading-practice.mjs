import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { practiceReadings, practiceReaderTexts, foundationReadings, errandsReadings, newsReadings, beginnerStoryId, findPracticeReading, nextPracticeReading } from "../src/data/practiceReadings.ts";
import { practiceHub, isPublicPracticeSlug, publicPracticeMetadata, publicPracticePages } from "../src/lib/practice/publicRoutes.ts";

assert.equal(new Set(practiceReadings.map(({ id }) => id)).size, 9);
assert.equal(practiceReaderTexts.length, 9);
assert.deepEqual(foundationReadings.map(({ difficulty }) => difficulty), ["A2", "A2", "B1"]);
assert.ok(errandsReadings.every(({ difficulty, source }) => difficulty === "A2" && !source));
assert.equal(errandsReadings.length, 3);
assert.equal(newsReadings.length, 2);
assert.ok(newsReadings.every(({ difficulty, source }) => difficulty === "B1" && /https:\/\/(www\.)?(paris\.fr|esa\.int)\//.test(source.url)));
assert.equal(findPracticeReading(beginnerStoryId).difficulty, "A1");
assert.equal(nextPracticeReading(beginnerStoryId).id, foundationReadings[0].id);
const visited = new Set();
for (let next = findPracticeReading(beginnerStoryId); next; next = nextPracticeReading(next.id)) {
  assert.ok(!visited.has(next.id), "public practice reading order has no cycle");
  visited.add(next.id);
}
assert.equal(visited.size, practiceReadings.length);
for (const text of practiceReadings) {
  assert.equal(text.language, "fr");
  assert.ok(text.body.split("\n\n").length >= 2);
  assert.ok(text.blurbEn && text.question && text.answer && text.glossary.length >= 2);
  assert.deepEqual(practiceReaderTexts.find(({ id }) => id === text.id).body, text.body);
  assert.ok(!("answer" in practiceReaderTexts.find(({ id }) => id === text.id)));
}
assert.equal(Object.keys(publicPracticePages).length, 4);
assert.equal(isPublicPracticeSlug("unknown"), false);
assert.equal(isPublicPracticeSlug("constructor"), false);
assert.equal(publicPracticeMetadata(practiceHub, "Example", "Example text").alternates.canonical, practiceHub);

const hostCode = readFileSync(new URL("../src/app/sitemap.ts", import.meta.url), "utf8");
assert.match(hostCode, /productionDomain\(\)/);
assert.match(hostCode, /Object\.keys\(publicPracticePages\)/);
const checklist = readFileSync(new URL("../src/components/practice/SevenDayChecklist.tsx", import.meta.url), "utf8");
assert.match(checklist, /window\.localStorage\.setItem\(checklistKey/);
assert.doesNotMatch(checklist, /fetch\(|sendBeacon|analytics/);
const reader = readFileSync(new URL("../src/components/Reader.tsx", import.meta.url), "utf8");
assert.match(reader, /recordReadingCompleted\(\)/, "public texts share the existing consent-gated completion flow");
assert.match(reader, /nextPracticeReading\(text\.id\)/);
console.log("17 public reading practice check groups passed");
