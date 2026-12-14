import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "French Grammar Reference | Sorlio",
  description: "Browse French grammar explanations and reference examples in Sorlio.",
  alternates: { canonical: "/grammar" },
};

export default function RouteLayout({ children }: { children: ReactNode }) {
  return children;
}
