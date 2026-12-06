"use client";

import { useEffect } from "react";
import { readingMetricsEnabled, recordReadingReturn } from "@/lib/readingMetrics";

export default function ReadingMetricsObserver() {
  useEffect(() => {
    if (!readingMetricsEnabled) return;
    recordReadingReturn();
    document.addEventListener("visibilitychange", recordReadingReturn);
    window.addEventListener("pageshow", recordReadingReturn);
    return () => {
      document.removeEventListener("visibilitychange", recordReadingReturn);
      window.removeEventListener("pageshow", recordReadingReturn);
    };
  }, []);
  return null;
}
