import Link from "next/link";
import PrintLab from "@/components/practice/PrintLab";
import { labStories } from "@/data/labStories";
import { publicPracticeMetadata } from "@/lib/practice/publicRoutes";

export const metadata = publicPracticeMetadata("/reading-lab/cards","Printable French reading cards","Seven printable French reading cards with A2 and B1 passages, comprehension prompts and a short glossary.");

export default function LabCards() {
  return <div className="lab-print mx-auto max-w-md space-y-4 px-5 pt-5">
    <header className="space-y-3">
      <Link href="/reading-lab" className="no-lab-print inline-flex min-h-11 items-center text-brand underline">Back to Reading Lab</Link>
      <h1 className="font-french text-3xl font-semibold">Printable French reading cards</h1>
      <PrintLab />
    </header>
    {labStories.map(story => <article className="space-y-2 rounded-lg border border-cream-dark p-4" key={story.id}>
      <p className="text-sm">{story.level} · {story.topic}</p><h2 className="text-xl font-semibold" lang="fr">{story.title}</h2>
      <div lang="fr">{story.lines.map(line => <p key={line}>{line}</p>)}</div>
      <p><strong>Check:</strong> {story.check}</p>
      <dl>{story.words.map(([word,definition]) => <div key={word}><dt className="inline font-semibold" lang="fr">{word}: </dt><dd className="inline">{definition}</dd></div>)}</dl>
    </article>)}
  </div>;
}
