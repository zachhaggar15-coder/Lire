"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { AppSettings, Difficulty, FontSize, ThemePreference, TranslationMode } from "@/types";
import { DEFAULT_SETTINGS, getSettings, saveSettings } from "@/lib/settings";
import { getSelectedReadingLevel, resetWalkthrough, updateSelectedReadingLevel } from "@/lib/onboarding";
import { clearOfflineRssTexts, getOfflineRssTextCount } from "@/lib/rss/rssTextCache";
import AccountCard from "@/components/AccountCard";
import AppBar from "@/components/AppBar";
import SpeechSettingsCard from "@/components/SpeechSettingsCard";
import { FeedbackButton } from "@/components/FeedbackModal";
import PwaInstallCard from "@/components/PwaInstallCard";
import { useDocumentTitle } from "@/lib/useDocumentTitle";
import { PLAY_STORE_URL, isAndroidApp } from "@/lib/androidApp";
import { readingMetricsEnabled, readingMetricsOptedIn, setReadingMetricsConsent } from "@/lib/readingMetrics";
import { funnelMetricsAvailable, funnelMetricsOptedIn, setFunnelMetricsConsent } from "@/lib/funnelMetrics";
import { markRated } from "@/lib/ratePrompt";
import { deploymentEnvironment } from "@/lib/config";

const FONT_SIZE_OPTIONS: { value: FontSize; label: string }[] = [
  { value: "small", label: "Small" },
  { value: "medium", label: "Medium" },
  { value: "large", label: "Large" },
];

const THEME_OPTIONS: { value: ThemePreference; label: string }[] = [
  { value: "system", label: "System" },
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
];

const LEVEL_OPTIONS: Difficulty[] =["A1", "A2", "B1", "B2", "C1", "C2"];

const TRANSLATION_MODE_OPTIONS: { value: TranslationMode; label: string; description: string }[] = [
  { value: "natural", label: "Natural", description: "Best for reading normally." },
  { value: "phrase-aware", label: "Phrase-aware", description: "Offline help for phrases and idioms." },
  { value: "literal", label: "Literal", description: "Word-by-word checking." },
];

function Toggle({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  description: string;
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className="flex w-full items-center justify-between gap-4 rounded-card border border-cream-dark bg-cream-card p-4 text-left"
      role="switch"
      aria-checked={checked}
    >
      <div className="min-w-0">
        <p className="font-semibold text-ink">{label}</p>
        <p className="mt-0.5 text-sm text-ink-muted">{description}</p>
      </div>
      <span
        className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors ${
          checked ? "bg-brand" : "bg-cream-fill"
        }`}
        aria-hidden="true"
      >
        <span
          className={`inline-block h-5 w-5 transform rounded-full bg-cream transition-transform ${
            checked ? "translate-x-6" : "translate-x-1"
          }`}
        />
      </span>
    </button>
  );
}

function SettingsSectionTitle({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div>
      <h2 className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-ink-faint">{title}</h2>
      <p className="mt-0.5 text-xs text-ink-muted">{subtitle}</p>
    </div>
  );
}

function SettingsLink({ href, title, description }: { href: string; title: string; description: string }) {
  return (
    <Link
      href={href}
      className="flex items-center justify-between gap-4 rounded-card border border-cream-dark bg-cream-card p-4"
    >
      <div className="min-w-0">
        <p className="font-semibold text-ink">{title}</p>
        <p className="mt-0.5 text-sm text-ink-muted">{description}</p>
      </div>
      <svg
        className="h-5 w-5 shrink-0 text-ink-muted"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M9 18l6-6-6-6" />
      </svg>
    </Link>
  );
}

export default function SettingsPage() {
  useDocumentTitle("Settings");
  const router = useRouter();
  const [settings, setSettings] = useState<AppSettings>(DEFAULT_SETTINGS);
  const [selectedLevel, setSelectedLevel] = useState<Difficulty>("A1");
  const [offlineCount, setOfflineCount] = useState(0);
  const [inAndroidApp, setInAndroidApp] = useState(false);
  const [readingMetrics, setReadingMetrics] = useState(false);
  const [showFunnelMetrics, setShowFunnelMetrics] = useState(false);
  const [funnelMetrics, setFunnelMetrics] = useState(false);
  const [funnelError, setFunnelError] = useState(false);
  const [metricsError, setMetricsError] = useState(false);
  useEffect(() => {
    setReadingMetrics(readingMetricsOptedIn());
    setShowFunnelMetrics(funnelMetricsAvailable());
    setFunnelMetrics(funnelMetricsOptedIn());
    setSettings(getSettings());
    setSelectedLevel(getSelectedReadingLevel());
    setOfflineCount(getOfflineRssTextCount());
    setInAndroidApp(isAndroidApp());
  }, []);

  function update(patch: Partial<AppSettings>) {
    setSettings(saveSettings(patch));
  }

  function changeLevel(level: Difficulty) {
    updateSelectedReadingLevel(level);
    setSelectedLevel(level);
  }

  function handleClearOffline() {
    if (offlineCount === 0) return;
    clearOfflineRssTexts();
    setOfflineCount(0);
  }

  return (
    <div className="ligne-screen">
      <AppBar title="Settings" kicker="You" backHref="/settings" backLabel="Back to You" />

      <div className="space-y-6">
        <section className="space-y-3">
          <SettingsSectionTitle title="Reading" subtitle="Level, display and help while you read." />

          <div className="rounded-card border border-cream-dark bg-cream-card p-4">
            <p className="font-semibold text-ink">Reading level</p>
            <p className="mt-0.5 text-sm text-ink-muted">Choose the level that feels closest right now.</p>
            <div className="mt-3 grid grid-cols-3 gap-1.5 rounded-full bg-cream-fill p-1 sm:grid-cols-6">
              {LEVEL_OPTIONS.map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => changeLevel(level)}
                  aria-label={`Set reading level to ${level}`}
                  aria-pressed={selectedLevel === level}
                  className={`ligne-segmented-button min-h-11 rounded-full py-2.5 text-sm font-semibold ${
                    selectedLevel === level ? "bg-brand text-cream" : "text-ink-muted"
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-card border border-cream-dark bg-cream-card p-4">
            <p className="font-semibold text-ink">Theme</p>
            <p className="mt-0.5 text-sm text-ink-muted">Dark mode is easier on the eyes at night. System follows your phone.</p>
            <div className="mt-3 grid grid-cols-3 gap-1.5 rounded-full bg-cream-fill p-1">
              {THEME_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => update({ theme: opt.value })}
                  aria-pressed={settings.theme === opt.value}
                  className={`ligne-segmented-button min-h-11 rounded-full py-2.5 text-sm font-semibold ${
                    settings.theme === opt.value ? "bg-brand text-cream" : "text-ink-muted"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-card border border-cream-dark bg-cream-card p-4">
            <p className="font-semibold text-ink">Font size</p>
            <div className="mt-3 grid grid-cols-3 gap-1.5 rounded-full bg-cream-fill p-1">
              {FONT_SIZE_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => update({ fontSize: opt.value })}
                  aria-pressed={settings.fontSize === opt.value}
                  className={`ligne-segmented-button min-h-11 rounded-full py-2.5 text-sm font-semibold ${
                    settings.fontSize === opt.value ? "bg-brand text-cream" : "text-ink-muted"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-card border border-cream-dark bg-cream-card p-4">
            <p className="font-semibold text-ink">English help</p>
            <p className="mt-0.5 text-sm text-ink-muted">Natural is best for beginners. Literal is for word-by-word checking.</p>
            <div className="mt-3 space-y-2">
              {TRANSLATION_MODE_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => update({ translationMode: opt.value })}
                  aria-pressed={settings.translationMode === opt.value}
                  className={`ligne-segmented-button w-full rounded-2xl px-3 py-2.5 text-left ${
                    settings.translationMode === opt.value ? "bg-brand text-cream" : "bg-cream-fill text-ink"
                  }`}
                >
                  <span className="block text-sm font-semibold">{opt.label}</span>
                  <span className={`block text-xs ${settings.translationMode === opt.value ? "text-cream/80" : "text-ink-muted"}`}>
                    {opt.description}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <details>
            <summary className="cursor-pointer rounded-card border border-cream-dark bg-cream-card p-4 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink-muted">
              Display and audio
            </summary>
            <div className="mt-3 space-y-3">
              <Toggle
                checked={settings.showSavedHighlights}
                onChange={(v) => update({ showSavedHighlights: v })}
                label="Saved word highlights"
                description="Highlight words you saved for review."
              />
              <SpeechSettingsCard settings={settings} onChange={update} />
            </div>
          </details>
        </section>


        <section className="space-y-3">
          <SettingsSectionTitle title="Support Sorlio" subtitle="Tell us what's working and what isn't." />
          {inAndroidApp && (
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                markRated();
              }}
              className="flex items-center justify-between gap-4 rounded-card border border-cream-dark bg-cream-card p-4"
            >
              <div className="min-w-0">
                <p className="font-semibold text-ink">Rate Sorlio</p>
                <p className="mt-0.5 text-sm text-ink-muted">Leave a rating on Google Play. It helps other learners find the app.</p>
              </div>
              <span className="shrink-0 rounded-full bg-brand px-3.5 py-2 text-xs font-semibold text-cream">Rate</span>
            </a>
          )}
          <div className="rounded-card border border-cream-dark bg-cream-card p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="font-semibold text-ink">Send feedback</p>
                <p className="mt-0.5 text-sm text-ink-muted">Report a problem or suggest an improvement.</p>
              </div>
              <FeedbackButton feature="settings" label="Open" />
            </div>
          </div>
        </section>

        <section className="space-y-3">
          <SettingsSectionTitle title="Account and app" subtitle="Account and sync, install options, privacy." />
          <div id="account" className="scroll-mt-4">
            <AccountCard />
          </div>
          <div className="rounded-card border border-cream-dark bg-cream-card p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-semibold text-ink">Replay the tutorial</p>
                <p className="mt-0.5 text-sm text-ink-muted">Redo the short interactive walkthrough. Your saved words and progress stay exactly as they are.</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  resetWalkthrough();
                  router.push("/");
                }}
                className="shrink-0 rounded-full bg-cream-dark px-3.5 py-2 text-xs font-semibold text-ink"
              >
                Restart
              </button>
            </div>
          </div>
          {!inAndroidApp && <PwaInstallCard />}
          {inAndroidApp && readingMetricsEnabled && (
            <>
              <Toggle
                checked={readingMetrics}
                onChange={(value) => {
                  const saved = setReadingMetricsConsent(value);
                  setMetricsError(!saved);
                  setReadingMetrics(readingMetricsOptedIn());
                }}
                label="Share reading stats (optional)"
                description="Help improve Sorlio by sharing two counts: when you finish a reading and when you come back on another day within a week. No stories, words or account details are sent. Off by default."
              />
              {metricsError && <p role="status" className="text-sm text-ink-muted">This device could not save your choice.</p>}
            </>
          )}
          {showFunnelMetrics && (
            <>
              <Toggle
                checked={funnelMetrics}
                onChange={(value) => {
                  setFunnelError(!setFunnelMetricsConsent(value));
                  setFunnelMetrics(funnelMetricsOptedIn());
                }}
                label="Share usage counts (optional)"
                description="Help improve Sorlio by sharing counts for finished readings, returning to read within a week, and opening Premium, tapping Google Play or starting checkout. No stories, words, account details or purchases are sent. Off by default; you can switch it off here any time."
              />
              {funnelError && <p role="status" className="text-sm text-ink-muted">This device could not save your choice.</p>}
            </>
          )}
          <SettingsLink href="/privacy" title="Privacy" description="What Sorlio stores, why, and your choices." />
          <SettingsLink href="/terms" title="Terms of use" description="The rules for using Sorlio and Premium." />
          <SettingsLink href="/credits" title="Credits and licences" description="Where Sorlio's texts, dictionary and news come from." />
          <SettingsLink href="/changelog" title="What is new" description="See recent visible changes to Sorlio." />
        </section>

        <details>
          <summary className="cursor-pointer rounded-card border border-cream-dark bg-cream-card p-4 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-ink-muted">
            Advanced
          </summary>
          <div className="mt-3 space-y-3">
            <Toggle
              checked={settings.aiTranslationEnabled}
              onChange={(v) => update({ aiTranslationEnabled: v })}
              label="Preload natural translations"
              description="Load one cached natural translation when you open a reading."
            />

            <div className="rounded-card border border-cream-dark bg-cream-card p-4">
              <p className="font-semibold text-ink">AI explanations</p>
              <p className="mt-0.5 text-sm text-ink-muted">Word and sentence AI help runs only when you ask for it.</p>
            </div>

            <div className="flex items-center justify-between gap-4 rounded-card border border-cream-dark bg-cream-card p-4">
              <div className="min-w-0">
                <p className="font-semibold text-ink">Offline articles</p>
                <p className="mt-0.5 text-sm text-ink-muted">
                  {offlineCount} {offlineCount === 1 ? "article" : "articles"} cached on this device.
                </p>
              </div>
              {offlineCount > 0 && (
                <button
                  type="button"
                  onClick={handleClearOffline}
                  className="ligne-pill shrink-0 bg-rose text-rose-ink"
                >
                  Clear
                </button>
              )}
            </div>

            <SettingsLink href="/lookup" title="English to French lookup" description="Look up an English word offline." />
            <SettingsLink href="/sources" title="News sources" description="Unhide or prefer the sources you see in News." />
            {/* Developer diagnostics: useful on preview builds, noise for readers. */}
            {deploymentEnvironment() !== "production" && (
              <>
                <SettingsLink href="/dictionary" title="Dictionary quality" description="See missing entries, saved corrections, and phrase coverage." />
              </>
            )}
          </div>
        </details>
      </div>
    </div>
  );
}
