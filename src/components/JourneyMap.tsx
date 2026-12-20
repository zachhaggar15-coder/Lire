"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import Link from "next/link";
import type { Difficulty, ReadingText } from "@/types";
import { getLastOpenedTextId, getProgress } from "@/lib/progress";
import { formatCategory, toPercent } from "@/lib/format";
import { getOnboardingState, getSelectedReadingLevel } from "@/lib/onboarding";
import { useGeneratedDictionary } from "@/lib/dictionary/useGeneratedDictionary";
import { getCurrentStreak, isActiveToday } from "@/lib/habit";
import { getGoals, getGoalsProgress } from "@/lib/goals";
import { getSavedWords } from "@/lib/storage";
import { buildReviewQueue } from "@/lib/spacedRepetition";
import { practiceReaderTexts } from "@/data/practiceReadings";
import AppIcon from "@/components/AppIcon";
import { PaperBrand } from "@/components/PaperBrand";
import BottomSheet from "@/components/BottomSheet";
import { getCustomTextById } from "@/lib/customTexts";
import { getCachedRssTextById } from "@/lib/rss/rssTextCache";
import { getBuiltInTextById } from "@/lib/publicDomainBank";
import { getJourneyText, JOURNEY_BANDS, NODES_PER_MAP, type Stage } from "@/lib/journey/ladder";
import { editorialLevel } from "@/lib/readingLevel";
import {
  getJourneyState,
  getJourneyStore,
  getNextTextForReader,
  isMapCelebrated,
  markMapCelebrated,
  skipJourneyText,
  skipJourneyTexts,
  type NextTextRecommendation,
  type StageProgress,
} from "@/lib/journey/state";

interface JourneyMapProps {
  selectedLevel?: Difficulty;
  onLevelChange?: (level: Difficulty) => void;
}

interface BandTone {
  soft: string;
  text: string;
  dot: string;
}

const BAND_TONES: Record<Difficulty, BandTone> = {
  A1: { soft: "bg-accent-mint", text: "text-accent-minttext", dot: "bg-accent-minttext" },
  A2: { soft: "bg-accent-sky", text: "text-accent-skytext", dot: "bg-accent-skytext" },
  B1: { soft: "bg-accent-gold", text: "text-accent-goldtext", dot: "bg-accent-goldtext" },
  B2: { soft: "bg-accent-violet", text: "text-accent-violettext", dot: "bg-accent-violettext" },
  C1: { soft: "bg-accent-pink", text: "text-accent-pinktext", dot: "bg-accent-pinktext" },
  C2: { soft: "bg-cream-sunken", text: "text-brand", dot: "bg-brand" },
};

export default function JourneyMap({ selectedLevel: selectedLevelProp, onLevelChange }: JourneyMapProps = {}) {
  const [, setVersion] = useState(0);
  const [mounted, setMounted] = useState(false);
  const [localLevel, setLocalLevel] = useState<Difficulty>("A2");
  // Unlike localLevel (which changes as soon as you browse a different band
  // tab), this stays fixed at whatever level was actually committed in
  // Settings when the map mounted — the fixed point LevelSwitcher marks so
  // browsing another band never looks identical to having changed level.
  const [committedLevel, setCommittedLevel] = useState<Difficulty | null>(null);
  const [openStageIndex, setOpenStageIndex] = useState<number | null>(null);
  const [pageState, setPage] = useState(0);
  const [capstoneOpen, setCapstoneOpen] = useState(false);
  const [levelSheetOpen, setLevelSheetOpen] = useState(false);
  const currentRef = useRef<HTMLLIElement | null>(null);

  useGeneratedDictionary();

  const selectedLevel = selectedLevelProp ?? localLevel;
  const visibleBand: Difficulty = JOURNEY_BANDS.includes(selectedLevel) ? selectedLevel : "B2";
  const fallbackOptions = {
    selectedLevel: visibleBand,
    progressById: {},
    skippedTextIds: [],
    knownWords: new Set<string>(),
    feedbackByTextId: {},
  };

  const journey = mounted ? getJourneyState({ selectedLevel: visibleBand }) : getJourneyState(fallbackOptions);
  const next = mounted ? getNextTextForReader({ selectedLevel: visibleBand }) : getNextTextForReader(fallbackOptions);
  const skipped = mounted ? new Set(getJourneyStore().skippedTextIds) : new Set<string>();
  const nextText = next ? getJourneyText(next.textId) : null;
  const nextVisible = nextText?.difficulty === visibleBand ? next : null;
  const visibleStages = journey.stages.filter((stageProgress) => stageProgress.stage.band === visibleBand);
  const hasVisibleStages = visibleStages.length > 0;
  const pageCount = Math.max(1, Math.ceil(visibleStages.length / NODES_PER_MAP));
  const page = Math.min(Math.max(0, pageState), pageCount - 1);
  const pageStages = visibleStages.slice(page * NODES_PER_MAP, page * NODES_PER_MAP + NODES_PER_MAP);
  const pageCleared = pageStages.filter((stageProgress) => stageProgress.status === "cleared").length;
  const pageCompletedTargets = pageStages.reduce((sum, stageProgress) => sum + Math.min(stageProgress.completedCount, stageProgress.targetCount), 0);
  const pageTotalTargets = pageStages.reduce((sum, stageProgress) => sum + stageProgress.targetCount, 0);
  const pageProgress = pageStages.length === 0 ? 0 : pageTotalTargets === 0 ? 1 : pageCompletedTargets / pageTotalTargets;
  const allPageCleared = pageStages.length > 0 && pageStages.every((stageProgress) => stageProgress.status === "cleared");
  const celebrated = mounted && allPageCleared && isMapCelebrated(visibleBand, page);
  const showPager = mounted && pageCount > 1 && (celebrated || page > 0);
  const currentStageIsVisible = pageStages.some((stageProgress) => stageProgress.stage.globalIndex === journey.currentStageIndex);
  const expandedStageIndex =
    openStageIndex !== null && pageStages.some((stageProgress) => stageProgress.stage.globalIndex === openStageIndex)
      ? openStageIndex
      : null;
  const streak = mounted ? getCurrentStreak() : 0;
  const todayActive = mounted ? isActiveToday() : false;
  const dueWords = mounted ? buildReviewQueue(getSavedWords()).length : 0;
  const goals = mounted ? getGoals() : null;
  const goalProgress = mounted ? getGoalsProgress() : null;
  const dailyTextGoal = goals?.articlesPerDay ?? 1;
  const textsToday = goalProgress?.articlesToday ?? 0;
  // A daily goal is offered after the first reading, not at sign-up; show
  // progress towards it only once the learner has chosen one.
  const goalChosen = mounted && !!getOnboardingState()?.goalPreset;
  const bandTone = BAND_TONES[visibleBand];
  const resumeTextId = mounted ? getLastOpenedTextId() : null;
  const hasInProgressReading = !!resumeTextId && getProgress(resumeTextId).status === "in-progress";
  // An open reading wins over the next lesson, wherever it came from.
  const resumeText =
    hasInProgressReading && resumeTextId && resumeTextId !== nextVisible?.textId
      ? getJourneyText(resumeTextId) ?? practiceReaderTexts.find((text) => text.id === resumeTextId) ?? getCustomTextById(resumeTextId) ?? getBuiltInTextById(resumeTextId) ?? getCachedRssTextById(resumeTextId) ?? null
      : null;
  const nextInProgress = !!nextVisible && getProgress(nextVisible.textId).status === "in-progress";
  const browsingAway = committedLevel !== null && visibleBand !== committedLevel;

  useEffect(() => {
    setMounted(true);
    const level = getSelectedReadingLevel();
    setLocalLevel(level);
    setCommittedLevel(level);
  }, []);

  // On band change (and once mounted with real progress), open the first map
  // the learner hasn't celebrated yet. That is either the map they're working
  // through, or one they've fully cleared but not yet marked "Complete section"
  // on — so finishing a map's last node never auto-skips its capstone.
  // Deliberately NOT keyed on currentStageIndex.
  useEffect(() => {
    if (!mounted) return;
    setOpenStageIndex(null);
    setCapstoneOpen(false);
    const pages = Math.max(1, Math.ceil(visibleStages.length / NODES_PER_MAP));
    let target = pages - 1;
    for (let p = 0; p < pages; p += 1) {
      if (!isMapCelebrated(visibleBand, p)) {
        target = p;
        break;
      }
    }
    setPage(target);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [visibleBand, mounted]);

  useEffect(() => {
    if (!mounted || !currentStageIsVisible || hasInProgressReading || window.location.hash !== "#journey-current") return;
    const timer = window.setTimeout(() => {
      currentRef.current?.scrollIntoView({ block: "center", behavior: "smooth" });
    }, 150);
    return () => window.clearTimeout(timer);
  }, [currentStageIsVisible, hasInProgressReading, journey.currentStageIndex, mounted, visibleBand]);

  function refresh() {
    setVersion((value) => value + 1);
  }

  // Switching the band tab only changes what map you're viewing — never the
  // learner's committed reading level. That's a deliberate action taken only
  // on the Settings page, so browsing ahead to a harder/easier band never
  // silently overwrites the level used for recommendations elsewhere.
  function handleLevelChange(level: Difficulty) {
    setLocalLevel(level);
    setOpenStageIndex(null);
    if (onLevelChange) onLevelChange(level);
    refresh();
  }

  function handleToggleStage(stageIndex: number) {
    setOpenStageIndex((current) => (current === stageIndex ? null : stageIndex));
  }

  function handleSkip(textId: string) {
    skipJourneyText(textId);
    refresh();
  }

  function handleJump(stage: Stage) {
    const remaining = stage.textIds.filter((id) => getProgress(id).status !== "completed");
    skipJourneyTexts(remaining);
    const nextStageIndex = stage.globalIndex + 1;
    setOpenStageIndex(pageStages.some((stageProgress) => stageProgress.stage.globalIndex === nextStageIndex) ? nextStageIndex : null);
    refresh();
  }

  function handleCelebrate() {
    markMapCelebrated(visibleBand, page);
    setCapstoneOpen(true);
    refresh();
  }

  function handlePage(delta: number) {
    setOpenStageIndex(null);
    setCapstoneOpen(false);
    setPage((current) => Math.min(Math.max(0, current + delta), pageCount - 1));
    if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <section className="bg-cream px-[22px] pb-4 pt-[calc(var(--safe-top)+1rem)] text-ink">
      <header>
        <div className="flex items-center justify-between gap-4 border-b border-cream-dark pb-3">
          <PaperBrand />
          <button
            type="button"
            onClick={() => setLevelSheetOpen(true)}
            aria-label={`Browse lesson levels, currently ${visibleBand}`}
            className="min-h-11 shrink-0 rounded-full bg-brand-light px-3 text-[11px] font-bold uppercase tracking-wide text-brand focus-visible:ring-2 focus-visible:ring-brand"
          >
            Level {visibleBand}
          </button>
        </div>

        {/* The one thing to do next, before anything else: resume what is
            open, otherwise the next lesson on the path. */}
        <NextActionHero resumeText={resumeText} nextText={nextVisible ? nextText : null} nextInProgress={nextInProgress} band={visibleBand} />
        {dueWords > 0 && (
          <Link href="/review" className="mt-3 flex min-h-12 items-center justify-between gap-3 rounded-2xl border border-brand/20 bg-brand-light px-4 py-3 text-sm font-semibold text-brand">
            <span>{dueWords} saved {dueWords === 1 ? "word" : "words"} ready to review</span>
            <span aria-hidden="true">→</span>
          </Link>
        )}

        <div className="mt-6 flex items-end justify-between gap-4">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-ink">
              {visibleBand} path
              {pageCount > 1 && <span className="font-normal text-ink-muted"> · map {page + 1} of {pageCount}</span>}
            </p>
            <p className="mt-0.5 text-xs text-ink-muted">
              {pageCleared} of {pageStages.length || 0} stops finished
              {goalChosen ? ` · today ${Math.min(textsToday, dailyTextGoal)} of ${dailyTextGoal} ${dailyTextGoal === 1 ? "text" : "texts"}` : ""}
              {browsingAway && committedLevel ? ` · your level is ${committedLevel}` : ""}
            </p>
            {streak > 0 && (
              <p className="mt-1 text-xs font-semibold text-brand">
                {streak} day streak{todayActive ? "" : " · read today to keep it"}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={() => setLevelSheetOpen(true)}
            className="min-h-11 shrink-0 text-sm font-semibold text-brand underline underline-offset-2"
          >
            Change level
          </button>
        </div>
        <div className="mt-3 ligne-progress-track" aria-hidden="true">
          <div className="ligne-progress-fill" style={{ width: `${toPercent(pageProgress)}%` }} />
        </div>

        <BottomSheet open={levelSheetOpen} onClose={() => setLevelSheetOpen(false)} ariaLabel="Choose lesson level">
          <h2 className="text-lg font-semibold text-ink">Lesson level</h2>
          <p className="mt-1 text-sm text-ink-muted">
            See the lessons for another level. Your reading level{committedLevel ? ` (${committedLevel})` : ""} stays as it is; change it in Settings.
          </p>
          <LevelSwitcher
            selectedLevel={visibleBand}
            committedLevel={committedLevel}
            onChange={(level) => {
              handleLevelChange(level);
              setLevelSheetOpen(false);
            }}
          />
        </BottomSheet>
      </header>

      {hasVisibleStages ? (
        <>
          <ol className="relative mt-7 pb-4" aria-label={`${visibleBand} lesson route · map ${page + 1}`}>
            <span className="absolute bottom-12 left-[18px] top-5 w-0.5 bg-cream-strong" aria-hidden="true" />
            <span
              className="absolute left-[18px] top-5 w-0.5 bg-brand transition-[height] duration-500 ease-out"
              style={{ height: `calc((100% - 4.25rem) * ${pageProgress})` }}
              aria-hidden="true"
            />
            {pageStages.map((stageProgress, index) => (
              <StageRouteStop
                key={stageProgress.stage.globalIndex}
                stageProgress={stageProgress}
                next={nextVisible}
                skipped={skipped}
                expanded={expandedStageIndex === stageProgress.stage.globalIndex}
                currentRef={stageProgress.status === "current" ? currentRef : undefined}
                isLast={index === pageStages.length - 1}
                bandTone={bandTone}
                enterDelayMs={Math.min(index, 9) * 32}
                onToggleStage={handleToggleStage}
                onSkip={handleSkip}
                onJump={handleJump}
              />
            ))}
            <CompleteSectionNode
              band={visibleBand}
              page={page}
              pageCount={pageCount}
              unlocked={allPageCleared}
              celebrated={celebrated}
              open={capstoneOpen}
              onToggle={() => setCapstoneOpen((value) => !value)}
              onCelebrate={handleCelebrate}
            />
          </ol>

          {showPager && (
            <MapPager
              page={page}
              pageCount={pageCount}
              canBack={page > 0}
              canForward={celebrated && page < pageCount - 1}
              onBack={() => handlePage(-1)}
              onForward={() => handlePage(1)}
            />
          )}
        </>
      ) : (
        <div className="ligne-card mt-7 px-5 py-6 text-center">
          <p className="text-[17px] font-semibold text-ink">{visibleBand} route coming soon</p>
          <p className="mt-2 text-sm text-ink-muted">The same ten-stop map will appear here when articles are added.</p>
        </div>
      )}
    </section>
  );
}



/**
 * The next thing to do, made dominant: a reading left open, otherwise the
 * journey's next lesson. Everything else on Lessons sits below it.
 */
function NextActionHero({
  resumeText,
  nextText,
  nextInProgress,
  band,
}: {
  resumeText: ReadingText | null;
  nextText: ReadingText | null;
  nextInProgress: boolean;
  band: Difficulty;
}) {
  const text = resumeText ?? nextText;
  if (!text) {
    return (
      <div className="mt-5 rounded-card bg-cream-card px-5 py-5 shadow-card">
        <p className="text-sm font-semibold text-ink-muted">{band} path</p>
        <p className="mt-1 text-lg font-semibold text-ink">You&rsquo;ve finished this map. Pick the next stop below.</p>
      </div>
    );
  }
  const continuing = !!resumeText || nextInProgress;
  return (
    <div className="mt-5">
      <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-accent-pinktext">Your French reading room</p>
      <h1 className="mt-2.5 font-french text-[clamp(1.65rem,7.5vw,2.35rem)] font-normal leading-[1.1] text-brand">
        {continuing ? "Pick up where you left off." : <>A little French<br /><span className="italic">goes a long way.</span></>}
      </h1>
      {!continuing && (
        <p className="mt-2 text-sm text-ink-muted">Read a little today. Tap words whenever you need help.</p>
      )}
      <div className="mt-3.5 rounded-2xl border border-cream-dark bg-cream-card p-3.5">
        <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-accent-pinktext">
          {editorialLevel(text) ?? (continuing ? "In progress" : `${band} path`)} · {text.minutes} min read
        </p>
        <p lang={text.language === "en" ? "en" : "fr"} className="mt-1.5 break-words font-french text-[25px] leading-tight text-brand">{text.title}</p>
        <Link
          href={`/reader/${encodeURIComponent(text.id)}`}
          className="ligne-pressable mt-3 flex min-h-12 items-center justify-between gap-3 rounded-xl bg-brand px-4 text-sm font-bold text-cream focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-cream-card"
        >
          {continuing ? "Continue reading" : "Start reading"}
          <span aria-hidden="true" className="text-lg leading-none">→</span>
        </Link>
      </div>
    </div>
  );
}

function LevelSwitcher({
  selectedLevel,
  committedLevel,
  onChange,
}: {
  selectedLevel: Difficulty;
  /** The learner's actual set-in-Settings level — null until mounted. Marked with a dot so browsing a different band never looks the same as having changed it. */
  committedLevel: Difficulty | null;
  onChange: (level: Difficulty) => void;
}) {
  const browsingAway = committedLevel !== null && selectedLevel !== committedLevel;
  return (
    <div className="mt-5" role="group" aria-label="Choose lesson level">
      <div className="grid grid-cols-3 gap-1.5 rounded-full bg-cream-fill p-1 sm:grid-cols-6">
        {JOURNEY_BANDS.map((level) => {
          const isYourLevel = level === committedLevel;
          return (
            <button
              key={level}
              type="button"
              aria-label={`Show ${level} lessons${isYourLevel ? " (your level)" : ""}`}
              aria-pressed={selectedLevel === level}
              onClick={() => onChange(level)}
              className={`flex min-h-11 flex-col items-center justify-center gap-0.5 rounded-full px-3 py-1.5 text-center text-[13px] font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/45 focus-visible:ring-offset-2 focus-visible:ring-offset-cream ${
                selectedLevel === level
                  ? "bg-brand text-cream"
                  : // A 4px dot alone read as almost identical to every other
                    // inactive level while browsing elsewhere — a light fill
                    // + ring makes "this is your level" identifiable at a
                    // glance without competing with the actual active pill.
                    isYourLevel
                    ? "bg-brand-light text-brand ring-1 ring-inset ring-brand/40"
                    : "text-ink-muted"
              }`}
            >
              {level}
              <span
                aria-hidden="true"
                className={`h-1 w-1 rounded-full ${
                  isYourLevel ? (selectedLevel === level ? "bg-cream" : "bg-brand") : "bg-transparent"
                }`}
              />
            </button>
          );
        })}
      </div>
      {browsingAway && (
        <p className="mt-2 text-center font-mono text-[10px] uppercase tracking-[0.1em] text-ink-faint">
          Browsing {selectedLevel} · your level is {committedLevel}
        </p>
      )}
    </div>
  );
}

function StageRouteStop({
  stageProgress,
  next,
  skipped,
  expanded,
  currentRef,
  isLast,
  bandTone,
  enterDelayMs,
  onToggleStage,
  onSkip,
  onJump,
}: {
  stageProgress: StageProgress;
  next: NextTextRecommendation | null;
  skipped: Set<string>;
  expanded: boolean;
  currentRef?: RefObject<HTMLLIElement | null>;
  isLast: boolean;
  bandTone: BandTone;
  enterDelayMs: number;
  onToggleStage: (stageIndex: number) => void;
  onSkip: (textId: string) => void;
  onJump: (stage: Stage) => void;
}) {
  const { stage } = stageProgress;
  const current = stageProgress.status === "current";
  const locked = stageProgress.status === "locked";
  const cleared = stageProgress.status === "cleared";
  const stageNext = current && next?.stageIndex === stage.globalIndex ? next : null;
  const nextOrder = stageNext ? stage.textIds.indexOf(stageNext.textId) : -1;
  const canJump = !!stageNext?.canJumpAhead && stageProgress.completedCount > 0;
  const panelId = `journey-stage-${stage.globalIndex}`;
  const stageCountLabel = `${Math.min(stageProgress.completedCount, stageProgress.targetCount)}/${stageProgress.targetCount || stage.textIds.length}`;
  const subtitle = stageSubtitle(stage);
  const stageNextProgress = stageNext ? getProgress(stageNext.textId).status : null;
  const stageActionLabel = stageNextProgress === "in-progress" ? "Continue lesson" : "Start lesson";

  return (
    <li
      id={current ? "journey-current" : undefined}
      ref={currentRef}
      className={`journey-map-node-enter relative pl-[34px] ${isLast ? "pb-7" : "pb-4"}`}
      style={{ animationDelay: `${enterDelayMs}ms` }}
    >
      <StageRailNode cleared={cleared} current={current} locked={locked} expanded={expanded} />

      {current ? (
        <div className="w-full rounded-card bg-yellow px-5 py-4 text-left text-yellow-ink">
          <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-yellow-muted">
            Recommended next · {stage.band} · {String(stage.indexInBand + 1).padStart(2, "0")}
          </span>
          <span className="mt-2 block font-french text-[22px] leading-tight text-ink">{stage.label}</span>
          <span className="mt-1 block text-xs font-semibold text-yellow-muted">{subtitle}</span>
          <span className="mt-4 flex items-center justify-between gap-3">
            <FourTicks completed={stageProgress.completedCount} target={stageProgress.targetCount} current />
            <span className="font-mono text-[10px] font-bold tracking-[0.08em] text-yellow-ink">{stageCountLabel}</span>
          </span>
          <div className="mt-4 grid grid-cols-[1fr_auto] gap-2">
            {stageNext ? (
              <Link
                href={`/reader/${encodeURIComponent(stageNext.textId)}`}
                className="ligne-pill flex min-h-11 items-center justify-center border border-yellow-muted/25 bg-cream-card/55 text-yellow-ink"
              >
                {stageActionLabel}
              </Link>
            ) : (
              <span className="ligne-pill flex min-h-11 items-center justify-center bg-cream-card/70 text-yellow-muted">
                Stage complete
              </span>
            )}
            <button
              type="button"
              aria-controls={panelId}
              aria-expanded={expanded}
              onClick={() => onToggleStage(stage.globalIndex)}
              className="ligne-pill min-h-11 border border-yellow-muted/25 bg-cream-card/55 text-yellow-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35"
            >
              {expanded ? "Hide list" : "Lesson list"}
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          aria-controls={panelId}
          aria-expanded={expanded}
          aria-label={locked ? `${stage.label} is locked` : expanded ? `Close ${stage.label}` : `Open ${stage.label}`}
          disabled={locked}
          onClick={() => onToggleStage(stage.globalIndex)}
          className={`w-full rounded-card bg-cream px-1 py-4 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35 disabled:cursor-default ${
            locked ? "opacity-60" : ""
          }`}
        >
          <span className="flex items-start gap-3">
            <span className="min-w-0 flex-1">
              <span className={`block font-french text-[20px] leading-tight ${cleared ? "text-journey-cleared" : "text-ink"}`}>{stage.label}</span>
              <span className={`mt-1 block text-[13px] ${cleared ? "text-ink-faint" : "text-ink-muted"}`}>{subtitle}</span>
            </span>
            <span className="shrink-0 pt-1">
              {cleared ? (
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-brand">Finished</span>
              ) : (
                <FourTicks completed={stageProgress.completedCount} target={stageProgress.targetCount} />
              )}
            </span>
          </span>
        </button>
      )}

      <div
        id={panelId}
        aria-hidden={!expanded || locked}
        // aria-hidden alone hides this from assistive tech but doesn't
        // remove its collapsed (max-h-0, invisible) contents from the tab
        // order — a keyboard user could still Tab into clipped lesson
        // links here. inert removes both in one step, matching the same
        // technique useModalFocus already uses for modal backgrounds.
        inert={!expanded || locked}
        className={`relative z-10 overflow-hidden transition-[max-height,opacity,margin-top] duration-[380ms] ease-[cubic-bezier(.4,0,.2,1)] ${
          expanded && !locked ? "mt-2 max-h-[1200px] opacity-100" : "mt-0 max-h-0 opacity-0"
        }`}
      >
        <div className="rounded-card border border-cream-dark bg-cream-card px-4 py-2">
          {stage.themes.map((theme) => (
            <div key={theme.id} className="py-2">
              {stage.themes.length > 1 && (
                <p className="pb-2 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-faint">{theme.title}</p>
              )}
              <div>
                {theme.textIds.map((textId) => {
                  const order = stage.textIds.indexOf(textId);
                  const status = getProgress(textId).status;
                  // Only completed lessons, in-progress ones, previously skipped
                  // ones, and the single recommended next lesson can be opened;
                  // everything further ahead in this node stays locked.
                  const locked =
                    current &&
                    nextOrder >= 0 &&
                    order > nextOrder &&
                    status !== "completed" &&
                    status !== "in-progress" &&
                    !skipped.has(textId);
                  return (
                    <LessonPreviewRow
                      key={textId}
                      textId={textId}
                      next={stageNext?.textId === textId ? stageNext : null}
                      skipped={skipped.has(textId)}
                      locked={locked}
                      allowSkip={current}
                      onSkip={onSkip}
                      bandTone={bandTone}
                    />
                  );
                })}
              </div>
            </div>
          ))}
          {current && canJump && (
            <details className="mt-2 py-1">
              <summary className="flex min-h-11 cursor-pointer items-center text-sm font-semibold text-ink-muted">More options</summary>
              <button
                type="button"
                onClick={() => onJump(stage)}
                className="ligne-pill mt-1 w-full border border-cream-dark bg-cream-sunken text-brand transition-colors duration-200 active:bg-brand active:text-cream"
              >
                Jump ahead to the next stage
              </button>
            </details>
          )}
        </div>
      </div>
    </li>
  );
}

function LessonPreviewRow({
  textId,
  next,
  skipped,
  locked,
  allowSkip,
  onSkip,
  bandTone,
}: {
  textId: string;
  next: NextTextRecommendation | null;
  skipped: boolean;
  locked: boolean;
  allowSkip: boolean;
  onSkip: (textId: string) => void;
  bandTone: BandTone;
}) {
  const text = getJourneyText(textId);
  if (!text) return null;

  const progress = getProgress(textId).status;
  const completed = progress === "completed";
  const reviewableSkipped = skipped && !completed;
  // Only a genuinely completed lesson is a "Review" — a skipped-but-unread lesson
  // (e.g. from "Jump ahead") still just opens the reading for the first time.
  const actionLabel = completed ? "Review again" : reviewableSkipped ? "Read" : progress === "in-progress" ? "Continue" : "Read";
  const meta = locked ? "Locked · finish the lesson above first" : lessonMeta(text, next, completed, reviewableSkipped);

  return (
    <div className={`border-t border-cream-dark py-3 first:border-t-0 ${locked ? "opacity-55" : ""}`}>
      <div className="flex items-start gap-3">
        {locked ? (
          <LockIcon className="mt-1 h-3 w-3 shrink-0 text-ink-faint" />
        ) : (
          <LessonStatusDot completed={completed} next={!!next} skipped={reviewableSkipped} bandTone={bandTone} />
        )}
        <div className="min-w-0 flex-1">
          <p lang="fr" className="font-french text-[16px] leading-snug text-ink">{text.title}</p>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.08em] text-ink-faint">{meta}</p>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-2 pl-6">
        {locked ? (
          <span className="ligne-pill min-h-9 cursor-default border border-cream-dark bg-cream-sunken text-ink-faint">Locked</span>
        ) : (
          <Link
            href={`/reader/${encodeURIComponent(text.id)}`}
            className={`ligne-pill min-h-9 ${
              next ? "bg-brand text-cream" : completed || reviewableSkipped ? "border border-cream-dark bg-cream-card text-brand" : "border border-cream-dark bg-cream-sunken text-brand"
            }`}
          >
            {actionLabel}
          </Link>
        )}
        {allowSkip && !locked && !next && !completed && !skipped && (
          <button
            type="button"
            onClick={() => onSkip(text.id)}
            className="ligne-pill min-h-9 border border-cream-dark bg-cream-card text-ink-muted"
          >
            Skip
          </button>
        )}
      </div>
    </div>
  );
}

function StageRailNode({
  cleared,
  current,
  locked,
  expanded,
}: {
  cleared: boolean;
  current: boolean;
  locked: boolean;
  expanded: boolean;
}) {
  if (cleared) {
    return (
      <span aria-hidden="true" className="absolute left-[9px] top-5 z-10 flex h-[17px] w-[17px] items-center justify-center rounded-full bg-brand text-cream ring-[5px] ring-cream">
        <CheckIcon className="h-2.5 w-2.5" />
      </span>
    );
  }

  if (current) {
    return (
      <span
        aria-hidden="true"
        className={`absolute left-[10px] z-10 h-[15px] w-[15px] rounded-full bg-cream ring-[5px] ring-cream transition-[top] duration-[380ms] ${
          expanded ? "top-6 border-[4px] border-brand" : "top-5 border-[4px] border-brand"
        }`}
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className={`absolute left-[14px] top-6 z-10 h-[9px] w-[9px] rounded-full ring-[5px] ring-cream ${
        locked ? "bg-cream-strong" : "bg-journey-dot"
      }`}
    />
  );
}

function FourTicks({
  completed,
  target,
  current = false,
}: {
  completed: number;
  target: number;
  current?: boolean;
}) {
  const ratio = target <= 0 ? 1 : completed / target;
  const filled = completed > 0 ? Math.max(1, Math.min(4, Math.floor(ratio * 4))) : 0;

  return (
    <span className="flex items-center gap-2" aria-label={`${completed} of ${target} texts completed`}>
      {[0, 1, 2, 3].map((index) => {
        const isFilled = index < filled;
        return (
          <span
            key={index}
            className={`flex h-[19px] w-[19px] items-center justify-center rounded-full ${
              isFilled
                ? "bg-brand text-cream"
                : current
                  ? "border border-journey-current text-journey-currenttext"
                  : "border border-journey-locked text-journey-lockedtext"
            }`}
          >
            <CheckIcon className="h-2.5 w-2.5" />
          </span>
        );
      })}
    </span>
  );
}

function LessonStatusDot({
  completed,
  next,
  skipped,
  bandTone,
}: {
  completed: boolean;
  next: boolean;
  skipped: boolean;
  bandTone: BandTone;
}) {
  const className = completed ? "bg-brand" : next ? "bg-yellow" : skipped ? bandTone.dot : "bg-cream-strong";
  return <span aria-hidden="true" className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${className}`} />;
}

function CompleteSectionNode({
  band,
  page,
  pageCount,
  unlocked,
  celebrated,
  open,
  onToggle,
  onCelebrate,
}: {
  band: Difficulty;
  page: number;
  pageCount: number;
  unlocked: boolean;
  celebrated: boolean;
  open: boolean;
  onToggle: () => void;
  onCelebrate: () => void;
}) {
  const hasNext = page < pageCount - 1;

  if (!unlocked) {
    return (
      <li className="relative pl-[34px] pt-1">
        <span aria-hidden="true" className="absolute left-[14px] top-4 h-2.5 w-2.5 rounded-full bg-cream-strong ring-[5px] ring-cream" />
        <div className="rounded-card bg-cream px-1 py-3 opacity-60">
          <p className="font-french text-[18px] leading-tight text-ink">Complete section</p>
          <p className="mt-1 text-[13px] text-ink-muted">Clear every stop on this map to unlock.</p>
        </div>
      </li>
    );
  }

  return (
    <li className="relative pl-[34px] pt-1">
      {celebrated ? (
        <span aria-hidden="true" className="absolute left-[9px] top-5 z-10 flex h-[17px] w-[17px] items-center justify-center rounded-full bg-brand text-cream ring-[5px] ring-cream">
          <CheckIcon className="h-2.5 w-2.5" />
        </span>
      ) : (
        <span aria-hidden="true" className="absolute left-[10px] top-5 z-10 h-[15px] w-[15px] rounded-full border-[4px] border-brand bg-cream ring-[5px] ring-cream" />
      )}

      <button
        type="button"
        aria-expanded={open}
        aria-label={celebrated ? "Section complete" : "Complete this section"}
        onClick={celebrated ? onToggle : onCelebrate}
        className="w-full rounded-card bg-yellow px-5 py-4 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35"
      >
        <span className="block font-mono text-[11px] uppercase tracking-[0.16em] text-yellow-muted">
          {celebrated ? "Section complete" : "Final stop"}
        </span>
        <span className="mt-2 block font-french text-[22px] leading-tight text-ink">
          {celebrated ? "Section complete!" : "Complete section"}
        </span>
        <span className="mt-1 block text-xs font-semibold text-yellow-muted">
          {celebrated
            ? hasNext
              ? "Tap to revisit your congratulations."
              : "You've finished the final map of this level."
            : "Tap to finish this map and celebrate."}
        </span>
      </button>

      <div
        aria-hidden={!open}
        className={`overflow-hidden transition-[max-height,opacity,margin-top] duration-[380ms] ease-[cubic-bezier(.4,0,.2,1)] ${
          open ? "mt-2 max-h-[640px] opacity-100" : "mt-0 max-h-0 opacity-0"
        }`}
      >
        <div className="rounded-card bg-brand px-5 py-7 text-center text-cream">
          <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-cream/70">
            {band} path · Map {page + 1} of {pageCount}
          </p>
          <p className="mt-3 font-french text-[26px] leading-tight">Congratulations!</p>
          <p className="mt-2 text-sm leading-relaxed text-cream/85">
            You&apos;ve cleared every stop on this map.
            {hasNext ? " Turn the page for a fresh set of themes." : " That was the last map of this level — superb work."}
          </p>
          {hasNext && (
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-cream/70">
              Use “Page forward ›” below to continue
            </p>
          )}
        </div>
      </div>
    </li>
  );
}

function MapPager({
  page,
  pageCount,
  canBack,
  canForward,
  onBack,
  onForward,
}: {
  page: number;
  pageCount: number;
  canBack: boolean;
  canForward: boolean;
  onBack: () => void;
  onForward: () => void;
}) {
  return (
    <div className="mt-1 flex items-center justify-between pb-3">
      <button
        type="button"
        onClick={onBack}
        disabled={!canBack}
        className={`min-h-12 min-w-12 font-mono text-[11px] uppercase tracking-[0.11em] transition-colors ${
          canBack ? "text-ink-muted active:text-brand" : "cursor-default text-ink-faint/40"
        }`}
      >
        ‹ Page back
      </button>
      <span className="font-mono text-[11px] uppercase tracking-[0.11em] text-ink-faint">
        {page + 1} / {pageCount}
      </span>
      <button
        type="button"
        onClick={onForward}
        disabled={!canForward}
        className={`min-h-12 min-w-12 font-mono text-[11px] uppercase tracking-[0.11em] transition-colors ${
          canForward ? "text-ink-muted active:text-brand" : "cursor-default text-ink-faint/40"
        }`}
      >
        Page forward ›
      </button>
    </div>
  );
}

function LockIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="4" y="11" width="16" height="9" rx="2" />
      <path d="M8 11V7a4 4 0 0 1 8 0v4" />
    </svg>
  );
}

function stageSubtitle(stage: Stage): string {
  if (stage.themes.length === 1) {
    const textCount = stage.themes[0]?.textIds.length ?? stage.textIds.length;
    return `${textCount} ${textCount === 1 ? "text" : "texts"}`;
  }
  return `${stage.themes.length} themes`;
}

function lessonMeta(text: ReadingText, next: NextTextRecommendation | null, completed: boolean, skipped: boolean): string {
  if (completed) return "Finished";
  if (skipped) return "Skipped · review anytime";
  const pieces = [formatCategory(text.category), `${text.minutes} min`, `${wordCount(text.body)} words`];
  if (next) pieces.push(`${toPercent(next.unknownWordRatio)}% new`);
  return pieces.join(" · ");
}

function wordCount(body: string): number {
  return body.trim().split(/\s+/).filter(Boolean).length;
}

function CheckIcon({ className }: { className?: string }) {
  return <AppIcon name="check" className={className} />;
}

