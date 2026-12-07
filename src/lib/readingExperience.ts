export const FIRST_A2_STORY = "starter-a2-038";
export const SAMPLE_FRENCH_SENTENCE = "Je m’en souviendrai longtemps !";

export function isSentencePreview(sentence: string | undefined): boolean {
  return sentence?.replace(/[’']/g, "'").replace(/\s+/g, " ").trim() === "Je m'en souviendrai longtemps !";
}

/** Preserve original paragraph positions for audio and English alignment. */
export function lessonPartRanges(count: number, format: "scroll" | "short" | "guided"): { start: number; end: number }[] {
  if (count <= 0) return [{ start: 0, end: 0 }];
  const parts = format === "scroll" ? 1 : format === "short" ? Math.min(3, count) : count;
  return Array.from({ length: parts }, (_, index) => ({
    start: Math.floor((index * count) / parts),
    end: Math.floor(((index + 1) * count) / parts),
  }));
}
