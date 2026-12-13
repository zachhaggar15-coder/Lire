import Link from "next/link";
import PrintLab from "@/components/practice/PrintLab";
import { labStories } from "@/data/labStories";
import { publicPracticeMetadata } from "@/lib/practice/publicRoutes";

export const metadata = publicPracticeMetadata("/reading-lab/worksheet/answers","Teacher answer key for the French worksheet","Separate answer key for the printable French Reading Lab phone dialogue and false-friends worksheet.");

const picks = labStories.filter((item) => item.id === "lab-phone-time" || item.id === "lab-faux-amis");

export default function LabAnswers() {
  return <div className="lab-print mx-auto max-w-md space-y-4 px-5 pt-5">
    <header className="space-y-3">
      <Link href="/reading-lab/worksheet" className="no-lab-print inline-flex min-h-11 items-center text-brand underline">Back to the worksheet</Link>
      <h1 className="font-french text-3xl font-semibold">Teacher answer key</h1>
      <PrintLab />
    </header>
    {picks.map((story,i) => <section className="space-y-2" key={story.id}>
      <h2 className="font-semibold">{i+1}. <span lang="fr">{story.title}</span></h2>
      <p>{story.answer}</p>
    </section>)}
  </div>;
}
