"use client";

export default function PrintLab() {
  return <button type="button" className="no-lab-print min-h-11 rounded-lg border border-cream-dark px-4 font-semibold text-brand underline" onClick={()=>window.print()}>Print or save as PDF</button>;
}
