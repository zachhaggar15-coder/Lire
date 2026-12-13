import Link from "next/link";
import { notFound } from "next/navigation";
import PublicReadingCard from "@/components/practice/PublicReadingCard";
import SevenDayChecklist, { type PracticeDay } from "@/components/practice/SevenDayChecklist";
import { beginnerStoryId, errandsReadings, foundationReadings, newsReadings } from "@/data/practiceReadings";
import { isPublicPracticeSlug, practiceHub, publicPracticeMetadata, publicPracticePages } from "@/lib/practice/publicRoutes";

const days: PracticeDay[] = [
  { day: 1, href: `/reader/${beginnerStoryId}`, title: "Get the main idea", task: "Read the café story once. Tell yourself what Maya is waiting for." },
  { day: 2, href: "/reader/practice-a2-missing-key", title: "Follow the order", task: "Read the story and put three things Nora does in order." },
  { day: 3, href: "/reader/practice-a2-refund", title: "Work out a reason", task: "Explain why Camille doesn’t take the grey jumper." },
  { day: 4, href: "/reader/practice-a2-late-train", title: "Find the useful detail", task: "Pick Amine’s bus before you check the answer." },
  { day: 5, href: "/reader/practice-a2-shopping-swap", title: "Read around an unknown word", task: "Guess a word from what happens around it, then tap it to check." },
  { day: 6, href: "/reader/practice-b1-repair-cafe", title: "Read for motivation", task: "Look for the reason Samira wants to come back next month." },
  { day: 7, href: `${practiceHub}/news#practice-b1-seine-2025`, title: "Separate the report from its date", task: "Read the Seine brief and say what changed in 2025, without assuming what is open now." },
];

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return Object.keys(publicPracticePages).map((slug) => ({ slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  if (!isPublicPracticeSlug(slug)) notFound();
  const page = publicPracticePages[slug];
  return publicPracticeMetadata(`${practiceHub}/${slug}`, page.title, page.description);
}

const introductions = {
  errands: "Practise three situations you might meet in everyday life. These stories are fictional, not travel notices or shop policies.",
  news: "Read once for who, what and when. These are Sorlio’s original dated summaries, not live updates. Check the primary source after trying the question.",
  "level-check": "Try both passages without opening a dictionary. Check the main idea and the answer after each. This is a starting-point suggestion, not a CEFR assessment.",
  "seven-days": "Do one small reading task each day, or go at your own pace. The checkboxes are optional: you can return to the next unchecked day.",
} as const;

export default async function ReadingPracticeGuide({ params }: Props) {
  const { slug } = await params;
  if (!isPublicPracticeSlug(slug)) notFound();
  const texts =
    slug === "errands" ? errandsReadings :
    slug === "news" ? newsReadings :
    slug === "level-check" ? foundationReadings.filter((item) => item.id !== "practice-a2-bike-shop") : [];
  return (
    <div className="mx-auto max-w-md space-y-6 px-5 pb-8 pt-[calc(var(--safe-top)+1.25rem)]">
      <header className="space-y-3">
        <Link href={practiceHub} className="inline-flex min-h-11 items-center text-sm font-semibold text-brand underline">All French reading practice</Link>
        <h1 className="font-french text-4xl font-semibold leading-tight">{publicPracticePages[slug].title}</h1>
        <p className="leading-relaxed text-ink-muted">{introductions[slug]}</p>
      </header>
      {texts.map((text) => <PublicReadingCard key={text.id} text={text} showNext={slug !== "level-check"} />)}
      {slug === "seven-days" && <SevenDayChecklist days={days} />}
      {slug === "level-check" && (
        <section aria-labelledby="choose-level" className="space-y-3 rounded-xl bg-cream-fill p-4">
          <h2 id="choose-level" className="font-semibold">Choose where to start</h2>
          <p>If the A2 story still takes frequent lookups, <Link className="text-brand underline" href={`/reader/${beginnerStoryId}`}>start with a short A1 story</Link>. If A2 felt comfortable but B1 was hard to follow, <Link className="text-brand underline" href={`${practiceHub}/errands`}>stay with A2 for now</Link>. If you could explain the B1 character’s motivation in your own words, <Link className="text-brand underline" href={`${practiceHub}/news`}>try B1 news</Link>.</p>
          <p className="text-sm">Read the <a className="text-brand underline" href="https://www.coe.int/en/web/common-european-framework-reference-languages/table-1-cefr-3.3-common-reference-levels-global-scale">Council of Europe’s CEFR descriptions</a> for the formal scale.</p>
        </section>
      )}
      <nav aria-label="More reading practice" className="rounded-xl bg-cream-fill p-3">
        <ul>
          {Object.entries(publicPracticePages).filter(([key]) => key !== slug).map(([key, page]) => (
            <li key={key}><Link className="inline-flex min-h-11 items-center text-sm font-semibold text-brand underline" href={`${practiceHub}/${key}`}>{page.nav}</Link></li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
