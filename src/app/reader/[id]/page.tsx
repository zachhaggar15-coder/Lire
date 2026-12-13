import type { Metadata } from "next";
import { findPracticeReading } from "@/data/practiceReadings";
import { getTextById, texts } from "@/data/texts";
import ReaderPageClient from "./ReaderPageClient";

export function generateStaticParams() {
  return texts.map((t) => ({ id: t.id }));
}

// Keep the interactive copy linkable without competing with the indexable guides.
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const text = findPracticeReading(id);
  if (!text) return {};
  const title = `${text.title} · ${text.difficulty} French reading | Sorlio`;
  return {
    title,
    description: text.blurbEn ?? undefined,
    alternates: { canonical: `/reader/${id}` },
    robots: { index: false, follow: true },
    openGraph: { title, url: `/reader/${id}` },
    twitter: { card: "summary", title },
  };
}

export default async function ReaderPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const hardcodedText = getTextById(id) ?? null;
  return <ReaderPageClient id={id} initialText={hardcodedText} />;
}
