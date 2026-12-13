import assert from "node:assert/strict";
import { labStories, labReaderTexts, labFilter, labPackVersion, normalizeDictation, csvField } from "../src/data/labStories.ts";

assert.equal(labStories.length, 7);
assert.equal(labReaderTexts.length, 7);
assert.equal(new Set(labStories.map((story)=>story.id)).size, 7);
assert.deepEqual(labStories.filter((story)=>story.episode).map((story)=>story.episode), [1,2,3]);
assert.equal(labFilter(labStories,"Regional French","","").length, 2);
assert.ok(labFilter(labStories,"","short","").length > 0);
assert.ok(labFilter(labStories,"","long","").length > 0);
assert.equal(labFilter(labStories,"Everyday dialogue","","Words that travel").length, 0);
assert.equal(labFilter(labStories,"","","The blue box").length, 3);
assert.equal(labFilter(labStories,"","short","").length + labFilter(labStories,"","long","").length, 7);
assert.equal(normalizeDictation(" C’est le Café ! "),normalizeDictation("c'est le cafe\u0301"));
assert.notEqual(normalizeDictation("du thé"),normalizeDictation("du the"));
assert.equal(csvField('a,b"c'),'"a,b""c"');
assert.equal(csvField(' =1+1'),'"\' =1+1"');
assert.equal(csvField('@cmd'),'"\'@cmd"');
assert.match(labPackVersion,/^20\d{2}-\d{2}-\d{2}-v\d+$/);
for (const story of labStories) {
  assert.ok(story.lines.length>=4);
  assert.ok(story.lines.some((line)=>line.toLowerCase().includes(story.grammar[0].toLowerCase())),story.id+" has inline grammar anchor");
  assert.equal(labReaderTexts.find((text)=>text.id===story.id).body,story.lines.join("\n\n"));
}
console.log("37 checks passed");
