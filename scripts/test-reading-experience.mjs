import assert from "node:assert/strict";
import { FIRST_A2_STORY, isSentencePreview, lessonPartRanges } from "../src/lib/readingExperience.ts";
import { getBuiltInTextById } from "../src/lib/publicDomainBank.ts";
import { tokenizeParagraphsToSentences } from "../src/lib/words.ts";

const story = getBuiltInTextById(FIRST_A2_STORY);
assert.ok(story);
assert.equal(story.difficulty, "A2");
const paragraphs = tokenizeParagraphsToSentences(story.body);
assert.equal(paragraphs.length, 13);
assert.equal(lessonPartRanges(paragraphs.length, "short").length, 3);
assert.equal(lessonPartRanges(paragraphs.length, "scroll").length, 1);
assert.equal(lessonPartRanges(paragraphs.length, "guided").length, 13);
for (const count of [0, 1, 2, 3, 4, 13, 30]) {
  for (const format of ["short", "scroll", "guided"]) {
    const ids = lessonPartRanges(count, format).flatMap(({ start, end }) =>
      Array.from({ length: end - start }, (_, i) => i + start));
    assert.deepEqual(ids, Array.from({ length: count }, (_, i) => i));
  }
}
assert.ok(paragraphs.flat().some(({ text }) => isSentencePreview(text)));
assert.equal(isSentencePreview("Je m’en souviendrai longtemps !"), true);
assert.equal(isSentencePreview("Je ne m'en souviendrai pas !"), false);
assert.equal(isSentencePreview(undefined), false);
assert.equal(getBuiltInTextById("starter-a2-063")?.difficulty, "A2");
assert.equal(getBuiltInTextById("starter-b1-058")?.difficulty, "B1");
console.log("Reading experience: paragraph partitioning, first-story preview, and graded picks passed.");
