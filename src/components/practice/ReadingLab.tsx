"use client";

import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";
import LabSpeech from "./LabSpeech";
import { labStories, labFilter, labTopics, labCollections, storyLength, type LabStory } from "@/data/labStories";

const chip = "min-h-11 rounded-lg border border-cream-dark px-3 text-sm font-semibold underline focus-visible:outline focus-visible:outline-2";
const prescriptions = { default: "font-french text-xl leading-relaxed", spacious: "font-french text-2xl leading-loose tracking-wide", plain: "font-sans text-lg leading-relaxed" } as const;
type Preset = keyof typeof prescriptions;

function Ordering({ story }: { story: LabStory }) {
  const [order, setOrder] = useState([2, 0, 1]);
  const [result, setResult] = useState("");
  function shift(at: number, step: number) {
    const to = at + step;
    if (to < 0 || to >= order.length) return;
    const copy = [...order];
    [copy[at], copy[to]] = [copy[to], copy[at]];
    setOrder(copy);
    setResult("");
  }
  return (
    <details className="space-y-3 rounded-xl bg-cream-fill p-4">
      <summary className="min-h-11 cursor-pointer py-2 font-semibold">Put the first three sentences in order</summary>
      <p className="text-sm">Use Move up and Move down to reconstruct the story. The passage above stays available if you need it.</p>
      <ol className="space-y-2">
        {order.map((sentence, at) => (
          <li key={sentence} className="rounded-lg bg-cream-card p-3">
            <p lang="fr">{story.lines[sentence]}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              <button type="button" className={chip} disabled={at === 0} aria-label={`Move sentence in position ${at+1} up`} onClick={() => shift(at,-1)}>Move up</button>
              <button type="button" className={chip} disabled={at === order.length-1} aria-label={`Move sentence in position ${at+1} down`} onClick={() => shift(at,1)}>Move down</button>
            </div>
          </li>
        ))}
      </ol>
      <button type="button" className={chip} onClick={() => setResult(order.every((sentence, at) => sentence === at) ? "Correct. You rebuilt the first three sentences." : "Not quite. Look for the sentence that sets the scene first.")}>Check the order</button>
      <p role="status" className="text-sm">{result}</p>
    </details>
  );
}

function StoryPractice({ story, preset }: { story: LabStory; preset: Preset }) {
  const [annotate,setAnnotate] = useState(false);
  const [correction,setCorrection] = useState("");
  const [copy,setCopy] = useState("");
  const paras = useRef<(HTMLParagraphElement | null)[]>([]);
  const glossary = useRef<HTMLDetailsElement | null>(null);
  const [example,note] = story.grammar;

  function onParagraphKey(e: KeyboardEvent<HTMLParagraphElement>, at: number) {
    // Shortcut letters are only active while a passage paragraph has focus.
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.target !== e.currentTarget) return;
    if (e.key === "j" || e.key === "k") {
      const next = paras.current[at + (e.key === "j" ? 1 : -1)];
      if (next) { e.preventDefault(); next.focus(); }
    }
    if (e.key === "d" && glossary.current) {
      e.preventDefault();
      glossary.current.open = true;
      glossary.current.querySelector("summary")?.focus();
    }
  }

  function highlight(line: string) {
    const at=line.toLocaleLowerCase("fr").indexOf(example.toLocaleLowerCase("fr"));
    if (!annotate || at < 0) return line;
    return <>{line.slice(0,at)}<mark className="rounded bg-brand-light px-0.5 text-brand">{line.slice(at,at+example.length)}</mark>{line.slice(at+example.length)}</>;
  }

  const next = typeof story.episode === "number" ? labStories.find((other)=>other.episode === (story.episode ?? 0) + 1) : undefined;
  const downloadTitle = story.level + " · " + story.title;
  return (
    <article id={story.id} aria-labelledby={story.id+"-title"} className="scroll-mt-5 space-y-4 rounded-2xl border border-cream-dark p-4 sm:p-6">
      <p className="text-sm font-semibold text-ink-muted">{story.level} · {storyLength(story)} words · {story.topic}</p>
      <h2 className="font-french text-2xl font-semibold" id={story.id+"-title"} lang="fr">{story.title}</h2>
      <details open className="space-y-3">
        <summary className="min-h-11 cursor-pointer py-2 font-semibold">Show or cover the French passage</summary>
        <p className="text-xs text-ink-muted">Keyboard: focus a paragraph, then J/K for next/previous or D for the glossary.</p>
        <button type="button" className={chip} aria-pressed={annotate} onClick={() => setAnnotate((show) => !show)}>{annotate ? "Hide" : "Highlight"} grammar in the passage</button>
        <div lang="fr" className={"space-y-3 "+prescriptions[preset]}>
          {story.lines.map((line,at) => <p key={line} tabIndex={0} ref={(node) => {paras.current[at]=node;}} onKeyDown={(e)=>onParagraphKey(e,at)} className="rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2">{highlight(line)}</p>)}
        </div>
        {annotate && <p className="rounded-lg bg-cream-fill p-3 text-sm"><strong lang="fr">{example}</strong>: {note}</p>}
      </details>
      <details ref={glossary} className="rounded-lg bg-cream-fill px-3">
        <summary className="min-h-11 cursor-pointer py-3 font-semibold">Glossary for <span lang="fr">{story.title}</span></summary>
        <dl className="space-y-2 pb-4">
          {story.words.map(([word,meaning]) => <div key={word}><dt lang="fr" className="font-semibold">{word}</dt><dd>{meaning}</dd></div>)}
        </dl>
      </details>
      <p className="font-semibold">{story.check}</p>
      <details className="space-y-2">
        <summary className="min-h-11 cursor-pointer py-3 text-brand underline">Show the answer</summary>
        <p>{story.answer}</p>
      </details>
      {story.sources && <ul className="text-sm">{story.sources.map(([label,url]) => <li key={url}><a className="inline-flex min-h-11 items-center text-brand underline" href={url}>{label}</a></li>)}</ul>}
      <div className="flex flex-wrap gap-3">
        <Link className="inline-flex min-h-11 items-center px-2 font-semibold text-brand underline" href={`/reader/${story.id}`} aria-label={`Continue ${downloadTitle} in the Reader`}>Open in the Reader</Link>
        {next && <Link className="inline-flex min-h-11 items-center px-2 font-semibold text-brand underline" href={`/reader/${next.id}`}>Next episode</Link>}
      </div>
      <Ordering story={story} />
      <LabSpeech lines={story.lines} />
      <details className="space-y-2">
        <summary className="min-h-11 cursor-pointer py-3 text-sm">Draft a correction for this text</summary>
        <p className="text-sm">Nothing is sent, stored or uploaded here. If you want to share it later, copy your draft. Leave out personal details.</p>
        <label className="grid gap-1 text-sm">Suggested wording or correction
          <textarea className="min-h-20 rounded-lg bg-cream-fill p-2" value={correction} onChange={(event)=>{setCorrection(event.target.value);setCopy("");}} maxLength={600} />
        </label>
        <button type="button" className={chip} disabled={!correction.trim()} onClick={async()=>{try { await navigator.clipboard.writeText(`Sorlio Reading Lab — ${story.title}\n\n${correction.trim()}`);setCopy("Draft copied. Nothing was sent."); } catch { setCopy("Clipboard access is unavailable. Select and copy your draft manually."); }}}>Copy the correction draft</button>
        <p role="status" className="text-sm">{copy}</p>
      </details>
    </article>
  );
}

export default function ReadingLab() {
  const [topic,setTopic]=useState("");
  const [length,setLength]=useState("");
  const [collection,setCollection]=useState("");
  const [preset,setPreset]=useState<Preset>("default");
  const visible=labFilter(labStories,topic,length,collection);
  const cls="min-h-11 rounded-lg border border-cream-dark bg-cream-card px-2 text-base";
  return (
    <div className="space-y-6">
      <section className="space-y-3 rounded-xl border border-cream-dark p-4" aria-label="Filter reading practice">
        <div className="grid gap-2 sm:grid-cols-2">
          <label className="grid gap-1 text-sm">Topic
            <select className={cls} value={topic} onChange={(e)=>setTopic(e.target.value)}><option value="">All topics</option>{labTopics.map(t=><option key={t}>{t}</option>)}</select>
          </label>
          <label className="grid gap-1 text-sm">Text length
            <select className={cls} value={length} onChange={(e)=>setLength(e.target.value)}><option value="">Any length</option><option value="short">70 words or fewer</option><option value="long">More than 70 words</option></select>
          </label>
          <label className="grid gap-1 text-sm">Editorial collection
            <select className={cls} value={collection} onChange={(e)=>setCollection(e.target.value)}><option value="">All collections</option>{labCollections.map(g=><option key={g}>{g}</option>)}</select>
          </label>
          <label className="grid gap-1 text-sm">Text display
            <select className={cls} value={preset} onChange={(e)=>setPreset(e.target.value as Preset)}><option value="default">Serif</option><option value="spacious">Larger with more space</option><option value="plain">Plain sans serif</option></select>
          </label>
        </div>
        <p role="status" className="text-sm">{visible.length} {visible.length === 1 ? "reading" : "readings"} shown. Filters and display apply to this page only.</p>
        <nav aria-label="Matching readings" className="flex flex-wrap gap-2">
          {visible.map(story => <a href={`#${story.id}`} key={story.id} lang="fr" className="inline-flex min-h-11 items-center rounded-lg bg-cream-fill px-2 text-sm text-brand underline">{story.title}</a>)}
        </nav>
      </section>
      {visible.map((story) => <StoryPractice key={story.id} story={story} preset={preset} />)}
      {visible.length === 0 && <button type="button" className={chip} onClick={()=>{setTopic("");setLength("");setCollection("");}}>Clear all filters</button>}
    </div>
  );
}
