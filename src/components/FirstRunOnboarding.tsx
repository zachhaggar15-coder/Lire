"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { beginnerStoryId } from "@/data/practiceReadings";
import { PaperBrand, PaperCafe } from "@/components/PaperBrand";
import type { Difficulty } from "@/types";
import { saveOnboarding } from "@/lib/onboarding";
import { getNextTextForReader } from "@/lib/journey/state";

/**
 * First run: one decision, then French.
 *
 * Closed testers found the old onboarding too much: a level picker with
 * optional topics and a daily goal, then a five-step tour, then a dashboard,
 * and only then a lesson. Now the learner sees what Sorlio is, picks how
 * comfortable they are reading French, and lands in a short reading. Each
 * interaction is explained the first time it matters (tap a word, add it to
 * Review, finish a reading), not before.
 *
 * Topics are learned from what they read; a daily goal is offered after the
 * first reading; Premium and accounts never appear here.
 */

interface LevelOption {
  value: Difficulty;
  /** How it feels, first: most learners don't know CEFR codes. */
  description: string;
}

const MAIN_LEVELS: LevelOption[] = [
  { value: "A2", description: "I understand simple French" },
  { value: "B1", description: "I can follow everyday French" },
  { value: "B2", description: "I can read fairly comfortably" },
];

const MORE_LEVELS: LevelOption[] = [
  { value: "A1", description: "I'm just starting" },
  { value: "C1", description: "I read French well" },
  { value: "C2", description: "I read French with ease" },
];

interface FirstRunOnboardingProps {
  onComplete?: () => void;
}

export default function FirstRunOnboarding({ onComplete }: FirstRunOnboardingProps) {
  const router = useRouter();
  const [screen, setScreen] = useState<"welcome" | "level">("welcome");
  const [level, setLevel] = useState<Difficulty | null>(null);
  const [showMore, setShowMore] = useState(false);
  const [sampleOpen, setSampleOpen] = useState(false);

  function start() {
    if (!level) return;
    saveOnboarding(level, []);
    onComplete?.();
    // Straight into the first reading the journey would pick at this level.
    const first = getNextTextForReader({ selectedLevel: level });
    if (first) router.push(`/reader/${encodeURIComponent(first.textId)}`);
  }

  function startBeginnerStory() {
    saveOnboarding("A1", []);
    onComplete?.();
    router.push(`/reader/${beginnerStoryId}`);
  }

  if (screen === "welcome") {
    return (
      <section className="flex min-h-[calc(100dvh-6rem)] flex-col justify-between" aria-labelledby="welcome-title">
        <div className="pt-4">
          <div className="border-b border-cream-dark pb-3"><PaperBrand /></div>
          <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.15em] text-accent-pinktext">Your French reading room</p>
          <h1 id="welcome-title" className="mt-3 font-french text-[clamp(1.85rem,8.6vw,2.5rem)] font-normal leading-[1.13] text-brand">
            Learn French by reading it.
          </h1>
          <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
            Read French at your level, tap words for their meaning, and save useful ones for review.
          </p>
          <button type="button" onClick={() => setScreen("level")} className="ligne-pill mt-4 min-h-12 w-full bg-brand text-cream">
            Get started · choose your level
          </button>
          <button type="button" onClick={startBeginnerStory} className="mt-2 flex min-h-11 w-full items-center justify-center rounded-xl border border-brand/30 px-4 font-semibold text-brand">
            Start with an A1 story
          </button>
          <p className="mt-1 text-xs text-ink-muted">About a minute. Start at beginner level; change it any time.</p>
          <div className="mt-4"><PaperCafe /></div>
          <div className="mt-4 rounded-2xl border border-cream-dark bg-cream-sunken px-4 py-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-accent-pinktext">Try a translation</p>
            <p lang="fr" className="mt-1 font-french text-xl text-ink">
              Je{" "}
              <button
                type="button"
                aria-expanded={sampleOpen}
                aria-controls="welcome-word-meaning"
                onClick={() => setSampleOpen((open) => !open)}
                className="min-h-11 rounded-lg bg-accent-pink px-1.5 font-semibold text-ink underline decoration-accent-pinktext decoration-2 underline-offset-4"
              >
                m&rsquo;en souviendrai
              </button>{" "}
              longtemps !
            </p>
            <p id="welcome-word-meaning" role="status" className="mt-1 text-sm text-ink" hidden={!sampleOpen}>
              I&rsquo;ll remember it. In this sentence: I&rsquo;ll remember it for a long time.
            </p>
          </div>
        </div>
        <div aria-hidden="true" style={{ paddingBottom: "calc(1rem + var(--safe-bottom))" }} />
      </section>
    );
  }

  const options = showMore ? [MORE_LEVELS[0], ...MAIN_LEVELS, ...MORE_LEVELS.slice(1)] : MAIN_LEVELS;

  return (
    <section className="flex min-h-[calc(100dvh-6rem)] flex-col justify-between" aria-labelledby="level-title">
      <div className="pt-4">
        <div className="mb-3 border-b border-cream-dark pb-3"><PaperBrand /></div>
        <button type="button" onClick={() => setScreen("welcome")} className="min-h-11 text-sm font-semibold text-ink-muted">
          ‹ Back
        </button>
        <h1 id="level-title" className="mt-2 text-[26px] font-semibold leading-tight text-ink">
          How comfortable are you reading French?
        </h1>
        <p className="mt-2 text-sm text-ink-muted">A starting point, not a test. You can change it any time.</p>

        <div role="radiogroup" aria-labelledby="level-title" className="mt-5 grid gap-2">
          {options.map((option) => {
            const selected = level === option.value;
            return (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => setLevel(option.value)}
                className={`flex min-h-14 items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left ${
                  selected ? "border-brand bg-brand text-cream" : "border-cream-dark bg-cream-card text-ink"
                }`}
              >
                <span className="text-base font-semibold">{option.description}</span>
                <span className={`text-sm font-semibold ${selected ? "text-cream/80" : "text-ink-muted"}`}>{option.value}</span>
              </button>
            );
          })}
        </div>
        {!showMore && (
          <button type="button" onClick={() => setShowMore(true)} className="mt-3 min-h-11 text-sm font-semibold text-brand underline underline-offset-2">
            More levels
          </button>
        )}
      </div>

      <div className="pt-4" style={{ paddingBottom: "calc(1rem + var(--safe-bottom))" }}>
        <button
          type="button"
          onClick={start}
          disabled={!level}
          className="ligne-pill min-h-12 w-full bg-brand text-cream disabled:bg-cream-dark disabled:text-ink-muted"
        >
          Start first reading
        </button>
      </div>
    </section>
  );
}
