import Link from "next/link";
import PublicReadingCard from "@/components/practice/PublicReadingCard";
import { beginnerStoryId, foundationReadings } from "@/data/practiceReadings";
import { practiceHub, publicPracticeMetadata, publicPracticePages } from "@/lib/practice/publicRoutes";

export const metadata = publicPracticeMetadata(
  practiceHub,
  "Free A2 and B1 French reading practice",
  "Read three original French passages at A2 and B1, check your understanding, or open any passage in the Sorlio reader for word help.",
);

export default function FrenchReadingPracticePage() {
  return (
    <div className="mx-auto max-w-md space-y-6 px-5 pb-8 pt-[calc(var(--safe-top)+1.25rem)]">
      <header className="space-y-3">
        <Link href="/" className="inline-flex min-h-11 items-center text-sm font-semibold text-brand underline">Sorlio lessons</Link>
        <h1 className="font-french text-4xl font-semibold leading-tight">French reading practice: A2 and B1</h1>
        <p className="text-base leading-relaxed text-ink-muted">Choose a short story. Read it once for the main idea, then try the question before opening the answer. No Sorlio account required.</p>
        <Link href={`/reader/${beginnerStoryId}`} className="inline-flex min-h-11 items-center font-semibold text-brand underline">Start with a short A1 story</Link>
        <nav aria-label="Choose a reading">
          <ul>
            {foundationReadings.map(({ id, title, difficulty }) => (
              <li key={id}><a className="inline-flex min-h-11 items-center gap-1 text-brand underline" href={`#${id}`}><span lang="fr">{title}</span> ({difficulty})</a></li>
            ))}
          </ul>
        </nav>
      </header>
      {foundationReadings.map((text) => <PublicReadingCard key={text.id} text={text} showNext />)}
      <nav aria-label="More reading practice" className="rounded-xl bg-cream-fill p-3">
        <ul>
          <li><Link className="inline-flex min-h-11 items-center font-semibold text-brand underline" href="/reading-lab">Reading Lab: stories and activities</Link></li>
          {Object.entries(publicPracticePages).map(([slug, page]) => (
            <li key={slug}><Link className="inline-flex min-h-11 items-center font-semibold text-brand underline" href={`${practiceHub}/${slug}`}>{page.nav}</Link></li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
