"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";

const checklistKey = "sorlio.public-reading-seven-days.v1";
const checklistChanged = "sorlio-public-reading-checklist-changed";
const serverSnapshot = () => "";

function snapshot(): string {
  try { return window.localStorage.getItem(checklistKey) ?? ""; } catch { return ""; }
}

function subscribe(listener: () => void) {
  window.addEventListener("storage", listener);
  window.addEventListener(checklistChanged, listener);
  return () => {
    window.removeEventListener("storage", listener);
    window.removeEventListener(checklistChanged, listener);
  };
}

export function parseDays(value: string): number[] {
  const tokens = value.split(",");
  return [1, 2, 3, 4, 5, 6, 7].filter((day) => tokens.includes(String(day)));
}

export type PracticeDay = { day: number; href: string; title: string; task: string };

export default function SevenDayChecklist({ days }: { days: PracticeDay[] }) {
  const stored = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  const [sessionOnly, setSessionOnly] = useState<number[] | null>(null);
  const selected = sessionOnly ?? parseDays(stored);
  const next = days.find(({ day }) => !selected.includes(day));

  function toggle(day: number, checked: boolean) {
    const pending = selected.filter((item) => item !== day);
    if (checked) pending.push(day);
    try {
      window.localStorage.setItem(checklistKey, pending.join(","));
      window.dispatchEvent(new Event(checklistChanged));
      if (sessionOnly !== null) setSessionOnly(null);
    } catch {
      setSessionOnly(pending);
    }
  }

  return (
    <div className="space-y-4">
      <p role="status" className="rounded-xl bg-cream-fill p-3 text-sm">
        {selected.length} of 7 days checked.
        {next ? <Link className="ml-2 inline-flex min-h-11 items-center font-semibold text-brand underline" href={next.href}>Continue day {next.day}</Link> : " You reached the end. Repeat any day you liked."}
      </p>
      <p className="text-sm leading-relaxed text-ink-muted">
        {sessionOnly ? "Storage is unavailable. Your checkmarks last while this page stays open." : "Check off each step yourself. These checks stay in this browser only; they are not an account or a reading score."}
      </p>
      <ol className="space-y-3">
        {days.map(({ day, href, title, task }) => (
          <li key={day} className="rounded-xl border border-cream-dark p-4">
            <h2 className="font-semibold">Day {day}: {title}</h2>
            <p>{task}</p>
            <div className="mt-2 flex flex-wrap items-center gap-x-5">
              <Link className="inline-flex min-h-11 items-center font-semibold text-brand underline" href={href} aria-label={`Open day ${day}: ${title}`}>Open reading</Link>
              <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-sm">
                <input type="checkbox" checked={selected.includes(day)} onChange={(event) => toggle(day, event.target.checked)} className="h-5 w-5 accent-brand" />
                Day {day} done
              </label>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
