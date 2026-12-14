import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Read French News with Vocabulary Help | Sorlio",
  description: "Browse French news and open a text in Sorlio’s reader for vocabulary help.",
  alternates: { canonical: "/live-news" },
};

export default function RouteLayout({ children }: { children: ReactNode }) {
  return children;
}
