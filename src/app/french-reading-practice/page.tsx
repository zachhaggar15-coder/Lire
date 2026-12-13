import type { Metadata } from "next";
import Link from "next/link";
import { practiceReadings } from "@/data/practiceReadings";

const title = "Free A2 and B1 French reading practice | Sorlio";
const description = "Read three original French passages at A2 and B1, check your understanding, or open any passage in the Sorlio reader for word help.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/french-reading-practice" },
  openGraph: { title, description, url: "/french-reading-practice" },
  twitter: { card: "summary", title, description },
};

export default function FrenchReadingPracticePage() {
  return (
    <div className="mx-auto max-w-md space-y-6 px-5 pb-8 pt-[calc(var(--safe-top)+1.25rem)]">
      <header className="space-y-3">
        <Link href="/" className="text-sm font-semibold text-brand underline">Sorlio lessons</Link>
        <h1 className="font-french text-4xl font-semibold leading-tight">French reading practice: A2 and B1</h1>
        <p className="text-base leading-relaxed text-ink-muted">Choose a short story. Read it once for the main idea, then try the question before opening the answer.</p>
        <nav aria-label="Choose a reading">
          <ul className="space-y-2">
            {practiceReadings.map(({ id, title: story, difficulty }) => (
              <li key={id}><a className="text-brand underline" href={`#${id}`}><span lang="fr">{story}</span> ({difficulty})</a></li>
            ))}
          </ul>
        </nav>
      </header>
      {practiceReadings.map(({ id, title: story, difficulty, minutes, body, question, answer }) => (
        <article key={id} id={id} aria-labelledby={`${id}-title`} className="scroll-mt-4 space-y-4 rounded-2xl border border-ink/15 p-4">
          <p className="text-sm font-semibold text-ink-muted">{difficulty} · about {minutes} min</p>
          <h2 id={`${id}-title`} lang="fr" className="font-french text-2xl font-semibold">{story}</h2>
          <div lang="fr" className="space-y-3 font-french text-xl leading-relaxed">
            {body.split("\n\n").map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <p className="font-semibold">{question}</p>
          <details className="space-y-2">
            <summary className="cursor-pointer text-brand underline">Show the answer</summary>
            <p className="text-sm leading-relaxed">{answer}</p>
          </details>
          <Link className="inline-block text-sm font-semibold text-brand underline" href={`/reader/${id}`}>
            Read <span lang="fr">{story}</span> with word help
          </Link>
        </article>
      ))}
    </div>
  );
}
