import { labStories, labPackVersion } from "@/data/labStories";

export const dynamic = "force-static";

function escapeHtml(s: string): string {
  return s.replace(/[&<>"']/g,(c)=>({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] ?? c);
}
const markup = () => '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sorlio Reading Lab offline pack</title><style>body{margin:auto;padding:1rem;max-width:44rem;font:1.1rem/1.6 Georgia,serif}article{padding:1rem;border:1px solid #888;border-radius:.6rem;margin:1rem 0}summary{cursor:pointer}@media print{article{break-inside:avoid}}</style></head><body>'+
    '<main><h1>French Reading Lab offline pack</h1><p>Edition ' + escapeHtml(labPackVersion) + '. Seven original A2/B1 readings, with no account or tracking. Save this file and open it in a browser while offline.</p>'+
    labStories.map((s) => '<article><small>'+escapeHtml(s.level+' · '+s.topic)+'</small><h2 lang="fr">'+escapeHtml(s.title)+'</h2><div lang="fr">'+
      s.lines.map((line)=>'<p>'+escapeHtml(line)+'</p>').join('')+'</div><p><b>Check:</b> '+escapeHtml(s.check)+
      '</p><details><summary>Show the answer</summary><p>'+escapeHtml(s.answer)+'</p></details><dl>'+s.words.map(([word,meaning])=>'<dt lang="fr">'+escapeHtml(word)+'</dt><dd>'+escapeHtml(meaning)+'</dd>').join('')+'</dl>'+
      (s.sources?.map(([label,url])=>'<p>Source (requires a connection): <a href="'+escapeHtml(url)+'">'+escapeHtml(label)+'</a></p>').join('') ?? '')+'</article>').join('')+
    '</main></body></html>';

export function GET(): Response {
  return new Response(markup(),{headers:{
    "Content-Type":"text/html; charset=utf-8",
    "Content-Disposition":`attachment; filename="sorlio-reading-lab-${labPackVersion}.html"`,
    "X-Robots-Tag":"noindex",
  }});
}
