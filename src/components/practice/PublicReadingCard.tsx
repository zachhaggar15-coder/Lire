import Link from "next/link";
import { nextPracticeReading, type PracticeReading } from "@/data/practiceReadings";

const control = "inline-flex min-h-11 items-center rounded-lg px-2 text-sm font-semibold text-brand underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

export default function PublicReadingCard({ text, showNext = false }: { text: PracticeReading; showNext?: boolean }) {
  const next = showNext ? nextPracticeReading(text.id) : undefined;
  return (
    <article id={text.id} aria-labelledby={`${text.id}-title`} className="scroll-mt-4 space-y-4 rounded-2xl border border-ink/15 px-4 py-5">
      <p className="text-sm font-semibold text-ink-muted">{text.difficulty} · about {text.minutes} min</p>
      <h2 id={`${text.id}-title`} lang="fr" className="font-french text-2xl font-semibold">{text.title}</h2>
      <div lang="fr" className="space-y-3 font-french text-xl leading-relaxed">
        {text.body.split("\n\n").map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
      {text.glossary && text.glossary.length > 0 && (
        <details className="rounded-lg bg-cream-fill px-2">
          <summary className="min-h-11 cursor-pointer py-3 text-sm font-semibold text-ink">Word help for <span lang="fr">{text.title}</span></summary>
          <dl className="space-y-2 px-1 pb-3">
            {text.glossary.map(([fr, en]) => (
              <div key={fr} className="break-words">
                <dt lang="fr" className="inline font-semibold">{fr}: </dt><dd className="inline">{en}</dd>
              </div>
            ))}
          </dl>
        </details>
      )}
      <p className="font-semibold">{text.question}</p>
      <details className="space-y-2">
        <summary className="min-h-11 cursor-pointer rounded-lg py-3 text-sm font-semibold text-brand underline underline-offset-4">Show the answer</summary>
        <p className="text-sm leading-relaxed">{text.answer}</p>
      </details>
      {text.source && <p className="text-sm text-ink-muted">Primary source: <a className="font-semibold underline underline-offset-4" href={text.source.url}>{text.source.label}</a>. This is Sorlio’s own simplified summary, not the source article.</p>}
      <div className="flex flex-wrap gap-x-2 gap-y-1">
        <Link className={control} href={`/reader/${text.id}`}>Read <span className="mx-1" lang="fr">{text.title}</span> with word help</Link>
        {next && <Link className={control} href={`/reader/${next.id}`}>Next: <span className="ml-1" lang="fr">{next.title}</span></Link>}
      </div>
    </article>
  );
}
