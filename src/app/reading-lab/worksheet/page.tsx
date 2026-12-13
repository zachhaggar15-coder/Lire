import Link from "next/link";
import PrintLab from "@/components/practice/PrintLab";
import { labStories } from "@/data/labStories";
import { publicPracticeMetadata } from "@/lib/practice/publicRoutes";

export const metadata = publicPracticeMetadata("/reading-lab/worksheet","A2 and B1 French teacher worksheet","A ready-to-print short French reading worksheet with a real-world phone dialogue and first-sense guessing check. Separate answer key.");

const picks = labStories.filter((item) => item.id === "lab-phone-time" || item.id === "lab-faux-amis");

export default function LabWorksheet() {
  return <div className="lab-print mx-auto max-w-md space-y-4 px-5 pt-5">
    <header className="space-y-3">
      <Link href="/reading-lab" className="no-lab-print inline-flex min-h-11 items-center text-brand underline">Back to Reading Lab</Link>
      <h1 className="font-french text-3xl font-semibold">French Reading Lab worksheet</h1>
      <p>Read each text once. Answer in French or English, then underline the sentence that supports your answer.</p>
      <PrintLab />
      <Link href="/reading-lab/worksheet/answers" className="no-lab-print inline-flex min-h-11 items-center text-brand underline">Open the separate teacher answer key</Link>
    </header>
    {picks.map((story,i) => <section key={story.id} className="space-y-3 border-b border-cream-dark pb-4">
      <h2 className="text-xl font-semibold"><span lang="fr">{story.title}</span> ({story.level})</h2>
      <div lang="fr">{story.lines.map(line => <p key={line}>{line}</p>)}</div>
      <p>{i+1}. {story.check}</p><p aria-hidden="true">__________________________________________________</p>
    </section>)}
  </div>;
}
