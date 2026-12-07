import { SAMPLE_FRENCH_SENTENCE } from "@/lib/readingExperience";

/** Fixed, editorial example; this component never sends the learner's text. */
export default function SentenceExplanationExample() {
  return (
    <details className="mt-4 rounded-card border border-cream-dark bg-cream-card p-4">
      <summary className="cursor-pointer py-2 text-sm font-semibold text-brand">See a free sentence explanation</summary>
      <div className="mt-2 space-y-2 text-sm leading-relaxed text-ink">
        <p lang="fr" className="font-french text-lg">{SAMPLE_FRENCH_SENTENCE}</p>
        <p><strong>Natural English:</strong> I’ll remember it for a long time.</p>
        <p>
          <span lang="fr">Se souvenir de</span> means “to remember”. The little word <span lang="fr">en</span> stands in
          for what happened that day. <span lang="fr">Souviendrai</span> puts the remembering in the future.
        </p>
        <p className="text-xs text-ink-muted">A prepared example, not generated from your reading.</p>
      </div>
    </details>
  );
}
