import Link from "next/link";
import ReadingLab from "@/components/practice/ReadingLab";
import LabExports from "@/components/practice/LabExports";
import { publicPracticeMetadata } from "@/lib/practice/publicRoutes";
import { labPackVersion } from "@/data/labStories";

export const metadata = publicPracticeMetadata("/reading-lab","French Reading Lab: A2 and B1 activities","Explore practical French dialogue, false friends, Francophone words and an episodic mystery. Try listening, word order and printable lessons.");

export default function ReadingLabPage() {
  return <div className="mx-auto max-w-md space-y-6 px-5 pb-8 pt-[calc(var(--safe-top)+1.25rem)]">
    <header className="space-y-3">
      <Link href="/french-reading-practice" className="inline-flex min-h-11 items-center font-semibold text-brand underline">All reading practice</Link>
      <h1 className="font-french text-4xl font-semibold leading-tight">French Reading Lab</h1>
      <p>Seven original A2 and B1 readings. Try a practical call, compare words across regions or solve the three-part mystery. No account is required.</p>
      <nav aria-label="Print and offline materials">
        <ul className="space-y-1">
          <li><Link className="inline-flex min-h-11 items-center font-semibold text-brand underline" href="/reading-lab/cards">Printable reading cards</Link></li>
          <li><Link className="inline-flex min-h-11 items-center font-semibold text-brand underline" href="/reading-lab/worksheet">Teacher worksheet</Link></li>
          <li><Link className="inline-flex min-h-11 items-center font-semibold text-brand underline" href="/reading-lab/worksheet/answers">Separate teacher answer key</Link></li>
          <li><a className="inline-flex min-h-11 items-center font-semibold text-brand underline" href="/reading-lab/offline-pack">Download offline story pack ({labPackVersion})</a></li>
        </ul>
      </nav>
    </header>
    <ReadingLab />
    <LabExports />
  </div>;
}
