"use client";

import { useState } from "react";
import { csvField, labStories } from "@/data/labStories";
import { practiceReadings } from "@/data/practiceReadings";
import { getSavedWords } from "@/lib/storage";
import { getAllProgress } from "@/lib/progress";

function downloadCsv(filename: string, records: string[][]) {
  const url = URL.createObjectURL(new Blob(["\uFEFF", records.map((row) => row.map(csvField).join(",")).join("\r\n")], {type:"text/csv;charset=utf-8"}));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function LabExports() {
  const [notice,setNotice] = useState("");
  function vocabulary() {
    try {
      const rows = getSavedWords().map((word) => [word.word, word.primaryTranslation, word.partOfSpeech ?? ""]);
      if (rows.length === 0) { setNotice("No saved vocabulary found in this browser."); return; }
      downloadCsv("sorlio-vocabulary.csv", [["word","meaning","part of speech"], ...rows]);
      setNotice(`Download started for ${rows.length} saved words.`);
    } catch { setNotice("Could not download vocabulary from this browser."); }
  }
  function progress() {
    try {
      const all = getAllProgress();
      const rows = [...labStories, ...practiceReadings].flatMap(({ id, title }) => {
        const status = all[id]?.status;
        return status === "completed" || status === "in-progress" ? [[title, status]] : [];
      });
      if (rows.length === 0) { setNotice("No practice or Lab reading progress found in this browser."); return; }
      downloadCsv("sorlio-reading-practice-progress.csv", [["reading","status"], ...rows]);
      setNotice(`Download started for ${rows.length} reading records.`);
    } catch { setNotice("Could not download progress from this browser."); }
  }
  const cls = "min-h-11 rounded-lg border border-cream-dark px-3 text-sm font-semibold underline focus-visible:outline focus-visible:outline-2";
  return (
    <section aria-labelledby="lab-export" className="space-y-3 rounded-xl border border-cream-dark p-4">
      <h2 id="lab-export" className="font-semibold">Download your browser data</h2>
      <p className="text-sm">Vocabulary includes just terms, meanings and parts of speech. Progress includes only public practice and Lab titles and statuses. Nothing is uploaded; imported passages and personal notes are excluded.</p>
      <div className="flex flex-wrap gap-2">
        <button type="button" className={cls} onClick={vocabulary}>Download vocabulary CSV</button>
        <button type="button" className={cls} onClick={progress}>Download reading progress CSV</button>
      </div>
      <p role="status" className="text-sm">{notice}</p>
    </section>
  );
}
