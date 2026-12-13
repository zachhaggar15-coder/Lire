import type { Metadata } from "next";

export const practiceHub = "/french-reading-practice";
export const publicPracticePages = {
  errands: { title: "A2 French reading: everyday errands", nav: "A2 everyday errands", description: "Read three original A2 French stories about returning a jumper, catching a later bus and swapping an ingredient. Check each answer and try the reader." },
  news: { title: "B1 French reading through news", nav: "B1 French through news", description: "Practise B1 French with two short, original summaries of dated news stories. Read for gist, check your answers and consult the primary sources." },
  "level-check": { title: "A2 or B1? French reading level check", nav: "A2 or B1 level check", description: "Compare one A2 and one B1 reading to choose a comfortable starting level. This informal self-check is not an exam or a CEFR certificate." },
  "seven-days": { title: "Seven days of French reading practice", nav: "Seven-day reading plan", description: "Build your French reading habit with seven short tasks. Pick up where you left off with an optional checklist stored in this browser." },
} as const;
export type PublicPracticeSlug = keyof typeof publicPracticePages;

export function isPublicPracticeSlug(slug: string): slug is PublicPracticeSlug {
  return Object.hasOwn(publicPracticePages, slug);
}

export function publicPracticeMetadata(path: string, headline: string, description: string): Metadata {
  const title = `${headline} | Sorlio`;
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path },
    twitter: { card: "summary", title, description },
  };
}
