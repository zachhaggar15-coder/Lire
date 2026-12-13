"use client";

import { useEffect, useRef, useState } from "react";
import { normalizeDictation } from "@/data/labStories";

const button = "min-h-11 rounded-lg border border-cream-dark px-3 text-sm font-semibold underline focus-visible:outline focus-visible:outline-2";

export default function LabSpeech({ lines }: { lines: string[] }) {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [selectedLine, setSelectedLine] = useState(0);
  const [rate, setRate] = useState(0.85);
  const [loops, setLoops] = useState(1);
  const [dictation, setDictation] = useState("");
  const [result, setResult] = useState("");
  const [reveal, setReveal] = useState(false);
  const generation = useRef(0);

  function stop() {
    generation.current += 1;
    if (typeof window !== "undefined" && "speechSynthesis" in window) window.speechSynthesis.cancel();
  }

  useEffect(() => {
    if (!("speechSynthesis" in window)) return;
    const speech = window.speechSynthesis;
    const refresh = () => setVoices(speech.getVoices().filter((voice) => voice.localService && /^fr(?:[-_]|$)/i.test(voice.lang)));
    const id = window.setTimeout(refresh, 0);
    speech.addEventListener("voiceschanged", refresh);
    return () => {
      window.clearTimeout(id);
      speech.removeEventListener("voiceschanged", refresh);
      generation.current += 1;
      speech.cancel();
    };
  }, []);

  function play(index: number, repeat: number) {
    const text = lines[index]?.replace(/^—\s+/, "");
    if (voices.length === 0 || !text) return;
    stop();
    const token = generation.current;
    const voice = voices[0];
    function turn(times: number) {
      if (token !== generation.current) return;
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.voice = voice;
      utterance.lang = voice.lang;
      utterance.rate = rate;
      utterance.onend = () => { if (times > 1) turn(times - 1); };
      utterance.onerror = () => { if (token === generation.current) setResult("Device speech did not play. Try the text exercise instead."); };
      window.speechSynthesis.speak(utterance);
    }
    setResult("");
    turn(repeat);
  }

  const dictationLine = lines[1] ?? lines[0] ?? "";
  const canPlay = voices.length > 0;
  return (
    <section aria-label="Device listening and dictation" className="space-y-3 rounded-xl bg-cream-fill p-4">
      <h3 className="font-semibold">Listen with device speech</h3>
      <p className="text-sm text-ink-muted">Synthetic practice audio from an installed French voice, not a human recording. No voice download is started here.</p>
      {!canPlay && <p className="text-sm">No local French voice is available in this browser. You can still do the reading and word-order exercises.</p>}
      {canPlay && (
        <>
          <div className="grid gap-2 sm:grid-cols-2">
            <label className="grid gap-1 text-sm">Sentence
              <select className="min-h-11 rounded-lg bg-cream-card px-2" value={selectedLine} onChange={(e) => { stop(); setSelectedLine(Number(e.target.value)); }}>
                {lines.map((line, i) => <option key={line} value={i}>Sentence {i + 1}</option>)}
              </select>
            </label>
            <label className="grid gap-1 text-sm">Speed
              <select className="min-h-11 rounded-lg bg-cream-card px-2" value={rate} onChange={(e) => { stop(); setRate(Number(e.target.value)); }}>
                {[0.6,0.75,0.85,1,1.15].map((speed) => <option key={speed} value={speed}>{speed}×</option>)}
              </select>
            </label>
          </div>
          <label className="flex min-h-11 cursor-pointer items-center gap-2 text-sm">
            <input type="checkbox" checked={loops === 3} onChange={(e) => { stop(); setLoops(e.target.checked ? 3 : 1); }} />
            Repeat the sentence three times
          </label>
          <div className="flex flex-wrap gap-2">
            <button className={button} type="button" onClick={() => play(selectedLine, loops)}>Play selected sentence</button>
            <button className={button} type="button" onClick={stop}>Stop audio</button>
          </div>
          <details className="space-y-2">
            <summary className="min-h-11 cursor-pointer py-3 font-semibold">Optional dictation</summary>
            <p className="text-sm">Cover the passage or close it. Listen, type the line, then check it. Accents are checked, punctuation is not.</p>
            <button className={button} type="button" onClick={() => { setReveal(false); play(lines.length > 1 ? 1 : 0, 1); }}>Play dictation line</button>
            <label className="grid gap-1 text-sm">Type the French you hear
              <textarea spellCheck={false} className="min-h-20 rounded-lg bg-cream-card p-2" value={dictation} onChange={(e) => { setDictation(e.target.value); setResult(""); }} />
            </label>
            <div className="flex flex-wrap gap-2">
              <button className={button} type="button" disabled={!dictation.trim()} onClick={() => setResult(normalizeDictation(dictation) === normalizeDictation(dictationLine) ? "Exact match, including accents." : "Not quite. Compare the exact wording and accents.")}>Check</button>
              <button className={button} type="button" onClick={() => setReveal((value) => !value)}>{reveal ? "Hide" : "Reveal"} the sentence</button>
            </div>
            {reveal && <p lang="fr">{dictationLine}</p>}
          </details>
        </>
      )}
      <p className="text-sm" role="status">{result}</p>
    </section>
  );
}
